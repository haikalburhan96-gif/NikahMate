package com.nikahmate.budget

import android.app.Activity
import android.os.Bundle
import android.graphics.Color
import android.view.View
import android.view.ViewGroup
import android.view.WindowInsets
import android.widget.FrameLayout
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.content.ContentValues
import android.os.Build
import android.content.res.Configuration
import android.provider.MediaStore
import java.text.SimpleDateFormat
import java.util.Date
import android.widget.Toast
import java.util.Locale
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import org.json.JSONObject

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private lateinit var rootView: FrameLayout
    private var pageReady = false
    private var pendingSyncText: String? = null
    private var photoCallback: ValueCallback<Array<Uri>>? = null

    companion object {
        private const val REQUEST_PICK_SYNC = 4107
        private const val REQUEST_PICK_PHOTO = 4108
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Android 15 may draw edge-to-edge. Apply system-bar insets to the
        // native root container (not WebView padding) so the entire HTML
        // viewport starts below the status bar and above the gesture bar.
        window.statusBarColor = Color.rgb(247, 246, 239)
        window.navigationBarColor = Color.rgb(247, 246, 239)
        window.decorView.systemUiVisibility =
            View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            window.isNavigationBarContrastEnforced = false
            window.isStatusBarContrastEnforced = false
        }

        val root = FrameLayout(this).apply {
            setBackgroundColor(Color.rgb(247, 246, 239))
        }
        rootView = root
        webView = createWebView()
        root.addView(
            webView,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        root.setOnApplyWindowInsetsListener { _, insets ->
            var left = 0
            var top = 0
            var right = 0
            var bottom = 0
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                val safeInsets = insets.getInsets(
                    WindowInsets.Type.statusBars() or
                        WindowInsets.Type.navigationBars() or
                        WindowInsets.Type.displayCutout()
                )
                left = safeInsets.left
                top = safeInsets.top
                right = safeInsets.right
                // When the keyboard is open, lift the app above it so fields stay visible.
                val imeBottom = insets.getInsets(WindowInsets.Type.ime()).bottom
                bottom = maxOf(safeInsets.bottom, imeBottom)
            } else {
                @Suppress("DEPRECATION")
                run {
                    left = insets.systemWindowInsetLeft
                    top = insets.systemWindowInsetTop
                    right = insets.systemWindowInsetRight
                    bottom = insets.systemWindowInsetBottom
                }
            }
            root.setPadding(left, top, right, bottom)
            webView.setPadding(0, 0, 0, 0)
            // Consume the insets here. If they are passed on, newer WebViews add the
            // same gesture-bar space again as CSS safe-area padding, which made the
            // bottom navigation bar look oversized.
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                WindowInsets.CONSUMED
            } else {
                @Suppress("DEPRECATION")
                val consumed = insets.consumeSystemWindowInsets()
                consumed
            }
        }
        setContentView(root)
        root.requestApplyInsets()
        webView.loadUrl("file:///android_asset/index.html")
        handleIncomingIntent(intent)
    }

    private fun createWebView(): WebView {
        val webView = WebView(this)
        webView.setBackgroundColor(Color.rgb(247, 246, 239))
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.allowFileAccess = true
        webView.settings.allowContentAccess = false
        webView.webViewClient = object : WebViewClient() {
            // Links from the e-Kad preview (Google Maps, Waze, WhatsApp, phone calls) open in
            // their own apps instead of replacing NikahMate inside the WebView.
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return false
                if (uri.scheme == "file" || uri.scheme == "about" || uri.scheme == "data" || uri.scheme == "blob") return false
                return try {
                    val intent = if (uri.scheme == "intent") Intent.parseUri(uri.toString(), Intent.URI_INTENT_SCHEME)
                    else Intent(Intent.ACTION_VIEW, uri)
                    intent.addCategory(Intent.CATEGORY_BROWSABLE)
                    startActivity(intent)
                    true
                } catch (e: Exception) {
                    Toast.makeText(this@MainActivity, "No app can open this link", Toast.LENGTH_SHORT).show()
                    true
                }
            }

            // If Android stops the page's renderer (usually to free memory while a heavy
            // e-Kad preview is open), start a fresh page instead of letting the app close.
            override fun onRenderProcessGone(view: WebView?, detail: RenderProcessGoneDetail?): Boolean {
                if (view != null && view === this@MainActivity.webView) recoverWebView()
                else view?.let { (it.parent as? ViewGroup)?.removeView(it); it.destroy() }
                return true
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                pageReady = true
                deliverPendingSync()
            }
        }
        webView.webChromeClient = object : WebChromeClient() {
            // Lets <input type="file" accept="image/*"> open the gallery (used for hantaran tray photos).
            // ACTION_GET_CONTENT needs no storage or camera permission.
            override fun onShowFileChooser(
                view: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                photoCallback?.onReceiveValue(null)
                photoCallback = filePathCallback
                return try {
                    val pick = Intent(Intent.ACTION_GET_CONTENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "image/*"
                    }
                    @Suppress("DEPRECATION")
                    startActivityForResult(Intent.createChooser(pick, "Choose a photo"), REQUEST_PICK_PHOTO)
                    true
                } catch (e: Exception) {
                    photoCallback = null
                    Toast.makeText(this@MainActivity, "No photo picker available", Toast.LENGTH_LONG).show()
                    false
                }
            }
        }
        webView.addJavascriptInterface(AndroidBridge(), "AndroidBridge")
        return webView
    }

    /** Replace a WebView whose renderer has gone, and reopen the screen the person was on. */
    private fun recoverWebView() {
        val old = webView
        rootView.removeView(old)
        old.destroy()
        pageReady = false
        webView = createWebView()
        rootView.addView(
            webView, 0,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        webView.loadUrl("file:///android_asset/index.html?recover=1")
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIncomingIntent(intent)
    }

    /** A partner update file opened from WhatsApp, Telegram, Files, email, etc. */
    private fun handleIncomingIntent(intent: Intent?) {
        if (intent == null) return
        try {
            val text: String? = when (intent.action) {
                Intent.ACTION_VIEW -> intent.data?.let { readText(it) }
                Intent.ACTION_SEND -> {
                    @Suppress("DEPRECATION")
                    val stream = intent.getParcelableExtra<Uri>(Intent.EXTRA_STREAM)
                    if (stream != null) readText(stream) else intent.getStringExtra(Intent.EXTRA_TEXT)
                }
                else -> null
            }
            if (!text.isNullOrBlank()) {
                pendingSyncText = text
                deliverPendingSync()
            }
        } catch (e: Exception) {
            Toast.makeText(this, "Could not open the update: ${e.message}", Toast.LENGTH_LONG).show()
        }
        intent.action = Intent.ACTION_MAIN
    }

    private fun readText(uri: Uri): String? =
        contentResolver.openInputStream(uri)?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }

    private fun deliverPendingSync() {
        val text = pendingSyncText ?: return
        if (!pageReady || !::webView.isInitialized) return
        pendingSyncText = null
        webView.evaluateJavascript(
            "window.nmReceiveSync && window.nmReceiveSync(" + JSONObject.quote(text) + ")", null
        )
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == REQUEST_PICK_PHOTO) {
            val uri = if (resultCode == RESULT_OK) data?.data else null
            photoCallback?.onReceiveValue(if (uri != null) arrayOf(uri) else null)
            photoCallback = null
            return
        }
        if (requestCode == REQUEST_PICK_SYNC && resultCode == RESULT_OK) {
            val uri = data?.data ?: return
            try {
                pendingSyncText = readText(uri)
                deliverPendingSync()
            } catch (e: Exception) {
                Toast.makeText(this, "Could not read the file: ${e.message}", Toast.LENGTH_LONG).show()
            }
        }
    }

    inner class AndroidBridge {
        @JavascriptInterface
        fun setDarkMode(dark: Boolean) {
            runOnUiThread {
                val barColor = if (dark) Color.rgb(18, 26, 22) else Color.rgb(247, 246, 239)
                window.statusBarColor = barColor
                window.navigationBarColor = barColor
                window.decorView.systemUiVisibility = if (dark) 0 else
                    (View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR)
                webView.setBackgroundColor(barColor)
                rootView.setBackgroundColor(barColor)
            }
        }

        // The WebView's prefers-color-scheme does not follow the phone's dark mode because the
        // activity uses a light theme, so the page asks the native side for the real system setting.
        @JavascriptInterface
        fun isSystemDark(): Boolean = isSystemInDarkMode()

        /** Saves the partner update to Downloads and opens the share sheet with it. */
        @JavascriptInterface
        fun shareSyncFile(filename: String, json: String, title: String) {
            runOnUiThread {
                try {
                    var shared = false
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        val values = ContentValues().apply {
                            put(MediaStore.Downloads.DISPLAY_NAME, filename)
                            put(MediaStore.Downloads.MIME_TYPE, "application/json")
                            put(MediaStore.Downloads.IS_PENDING, 1)
                        }
                        val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                        if (uri != null) {
                            contentResolver.openOutputStream(uri)?.use { it.write(json.toByteArray(Charsets.UTF_8)) }
                            values.clear()
                            values.put(MediaStore.Downloads.IS_PENDING, 0)
                            contentResolver.update(uri, values, null, null)
                            val send = Intent(Intent.ACTION_SEND).apply {
                                type = "application/json"
                                putExtra(Intent.EXTRA_STREAM, uri)
                                putExtra(Intent.EXTRA_SUBJECT, title)
                                putExtra(Intent.EXTRA_TEXT, "$title. Open this file with NikahMate.")
                                clipData = ClipData.newRawUri(filename, uri)
                                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                            }
                            startActivity(Intent.createChooser(send, title))
                            shared = true
                        }
                    }
                    if (!shared) {
                        // Older Android: send the update as text instead of a file.
                        val send = Intent(Intent.ACTION_SEND).apply {
                            type = "text/plain"
                            putExtra(Intent.EXTRA_SUBJECT, title)
                            putExtra(Intent.EXTRA_TEXT, json)
                        }
                        startActivity(Intent.createChooser(send, title))
                    }
                } catch (e: Exception) {
                    Toast.makeText(this@MainActivity, "Could not share the update: ${e.message}", Toast.LENGTH_LONG).show()
                }
            }
        }

        /** Saves the countdown keepsake image to Pictures/NikahMate and opens the share sheet. */
        @JavascriptInterface
        fun shareImage(base64Png: String, filename: String, title: String) {
            shareImageWithText(base64Png, filename, title, "", "image/png")
        }

        /** Saves an image to Pictures/NikahMate and shares it with optional caption text (e-Kad + invitation message). */
        @JavascriptInterface
        fun shareImageWithText(base64Image: String, filename: String, title: String, text: String, mime: String) {
            runOnUiThread {
                try {
                    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
                        Toast.makeText(this@MainActivity, "Image sharing needs Android 10 or newer. Please take a screenshot instead.", Toast.LENGTH_LONG).show()
                        return@runOnUiThread
                    }
                    val bytes = android.util.Base64.decode(base64Image, android.util.Base64.DEFAULT)
                    val values = ContentValues().apply {
                        put(MediaStore.Images.Media.DISPLAY_NAME, filename)
                        put(MediaStore.Images.Media.MIME_TYPE, mime)
                        put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/NikahMate")
                        put(MediaStore.Images.Media.IS_PENDING, 1)
                    }
                    val uri = contentResolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
                    if (uri == null) {
                        Toast.makeText(this@MainActivity, "Could not save the image", Toast.LENGTH_LONG).show()
                        return@runOnUiThread
                    }
                    contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                    values.clear()
                    values.put(MediaStore.Images.Media.IS_PENDING, 0)
                    contentResolver.update(uri, values, null, null)
                    val send = Intent(Intent.ACTION_SEND).apply {
                        type = mime
                        putExtra(Intent.EXTRA_STREAM, uri)
                        if (text.isNotBlank()) putExtra(Intent.EXTRA_TEXT, text)
                        clipData = ClipData.newRawUri(filename, uri)
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    }
                    startActivity(Intent.createChooser(send, title))
                    Toast.makeText(this@MainActivity, "Saved to Pictures/NikahMate", Toast.LENGTH_SHORT).show()
                } catch (e: Exception) {
                    Toast.makeText(this@MainActivity, "Could not share the image: ${e.message}", Toast.LENGTH_LONG).show()
                }
            }
        }

        @JavascriptInterface
        fun shareText(text: String, title: String) {
            runOnUiThread {
                try {
                    val send = Intent(Intent.ACTION_SEND).apply {
                        type = "text/plain"
                        putExtra(Intent.EXTRA_SUBJECT, title)
                        putExtra(Intent.EXTRA_TEXT, text)
                    }
                    startActivity(Intent.createChooser(send, title))
                } catch (e: Exception) {
                    Toast.makeText(this@MainActivity, "Sharing is not available", Toast.LENGTH_LONG).show()
                }
            }
        }

        @JavascriptInterface
        fun copyText(text: String) {
            runOnUiThread {
                val clipboard = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                clipboard.setPrimaryClip(ClipData.newPlainText("NikahMate update", text))
            }
        }

        @JavascriptInterface
        fun pickSyncFile() {
            runOnUiThread {
                try {
                    val pick = Intent(Intent.ACTION_GET_CONTENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "*/*"
                        putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("application/json", "text/plain", "application/octet-stream"))
                    }
                    @Suppress("DEPRECATION")
                    startActivityForResult(Intent.createChooser(pick, "Choose the NikahMate update file"), REQUEST_PICK_SYNC)
                } catch (e: Exception) {
                    Toast.makeText(this@MainActivity, "No file picker available", Toast.LENGTH_LONG).show()
                }
            }
        }

                        @JavascriptInterface
        fun saveCsv(csv: String) {
            runOnUiThread {
                try {
                    val filename = "NikahMate_Budget_" + SimpleDateFormat("yyyyMMdd_HHmm", Locale.US).format(Date()) + ".csv"
                    val values = ContentValues().apply {
                        put(MediaStore.Downloads.DISPLAY_NAME, filename)
                        put(MediaStore.Downloads.MIME_TYPE, "text/csv")
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                            put(MediaStore.Downloads.IS_PENDING, 1)
                        }
                    }
                    val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                    if (uri != null) {
                        contentResolver.openOutputStream(uri)?.use { it.write(csv.toByteArray(Charsets.UTF_8)) }
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                            values.clear()
                            values.put(MediaStore.Downloads.IS_PENDING, 0)
                            contentResolver.update(uri, values, null, null)
                        }
                        Toast.makeText(this@MainActivity, "CSV saved to Downloads", Toast.LENGTH_LONG).show()
                    } else {
                        Toast.makeText(this@MainActivity, "Could not save CSV", Toast.LENGTH_LONG).show()
                    }
                } catch (e: Exception) {
                    Toast.makeText(this@MainActivity, "Export failed: ${e.message}", Toast.LENGTH_LONG).show()
                }
            }
        }
    }

    private fun isSystemInDarkMode(): Boolean =
        (resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        if (::webView.isInitialized) {
            webView.evaluateJavascript("window.nmSystemThemeChanged && window.nmSystemThemeChanged()", null)
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (!::webView.isInitialized) {
            @Suppress("DEPRECATION")
            super.onBackPressed()
            return
        }
        // Let the page close dialogs and return from toolkit screens first.
        // If the page throws while handling back, stay in the app rather than closing it.
        webView.evaluateJavascript("(function(){try{return (window.nmBack && window.nmBack()) ? 'handled' : 'exit'}catch(e){return 'handled'}})()") { result ->
            if (result == null || result.contains("exit")) finish()
        }
    }
}

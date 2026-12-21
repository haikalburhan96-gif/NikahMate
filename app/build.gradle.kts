plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.nikahmate.budget"
    compileSdk = 35

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    defaultConfig {
        applicationId = "com.nikahmate.budget"
        minSdk = 23
        targetSdk = 35
        versionCode = 40
        versionName = "1.0.21"
    }

    // Release signing: the key comes from environment variables set by GitHub Actions
    // (or by you, for a local release build). Never commit the keystore itself.
    val releaseKeystore = System.getenv("NM_KEYSTORE_FILE")
    signingConfigs {
        create("release") {
            if (releaseKeystore != null) {
                storeFile = file(releaseKeystore)
                storePassword = System.getenv("NM_KEYSTORE_PASSWORD")
                keyAlias = System.getenv("NM_KEY_ALIAS")
                keyPassword = System.getenv("NM_KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        getByName("release") {
            isMinifyEnabled = false
            if (releaseKeystore != null) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    // Release: NikahMate-v1.0.0.apk   Debug (testing only): NikahMate-v1.0.0-debug.apk
    applicationVariants.all {
        val variant = this
        outputs.all {
            val suffix = if (variant.buildType.name == "release") "" else "-${variant.buildType.name}"
            (this as com.android.build.gradle.internal.api.BaseVariantOutputImpl).outputFileName =
                "NikahMate-v${variant.versionName}$suffix.apk"
        }
    }
}

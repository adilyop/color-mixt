// Release signing and permissions of the Google Play version. `android/` is generated,
// so both are applied here and not by editing the native files.
const fs = require('fs');
const path = require('path');
const { withAppBuildGradle, withDangerousMod } = require('expo/config-plugins');

/** Gradle properties of the upload key. Their values never belong in the repository. */
const PROPERTIES = [
  'COLORMIXT_UPLOAD_STORE_FILE',
  'COLORMIXT_UPLOAD_STORE_PASSWORD',
  'COLORMIXT_UPLOAD_KEY_ALIAS',
  'COLORMIXT_UPLOAD_KEY_PASSWORD',
];

// Without the key, an APK stays signed with the debug key for phone tests, but no bundle
// is built: Google Play would reject it.
const CHECKS = `def uploadProperties = [${PROPERTIES.map((name) => `'${name}'`).join(', ')}]
def missingUploadProperties = uploadProperties.findAll { !findProperty(it) }
def hasUploadKey = missingUploadProperties.isEmpty()
if (!hasUploadKey && missingUploadProperties.size() < uploadProperties.size()) {
    throw new GradleException("Incomplete upload key, missing: \${missingUploadProperties.join(', ')}")
}
if (!hasUploadKey) {
    gradle.taskGraph.whenReady { graph ->
        if (graph.allTasks.any { it.project == project && it.name == 'bundleRelease' }) {
            throw new GradleException("A release bundle needs the upload key, missing: \${missingUploadProperties.join(', ')}")
        }
    }
}
`;

const SIGNING_CONFIG = `        release {
            if (hasUploadKey) {
                storeFile file(findProperty('COLORMIXT_UPLOAD_STORE_FILE'))
                storePassword findProperty('COLORMIXT_UPLOAD_STORE_PASSWORD')
                keyAlias findProperty('COLORMIXT_UPLOAD_KEY_ALIAS')
                keyPassword findProperty('COLORMIXT_UPLOAD_KEY_PASSWORD')
            }
        }
`;

/** Fails loudly if the generated file no longer looks as expected. */
function replace(source, pattern, replacement) {
  if (!pattern.test(source)) {
    throw new Error(`with-play-release: ${pattern} not found in android/app/build.gradle`);
  }
  return source.replace(pattern, replacement);
}

function addReleaseSigning(gradle) {
  let result = replace(gradle, /^android \{/m, (match) => `${CHECKS}\n${match}`);
  result = replace(result, /^ {4}signingConfigs \{\r?\n/m, (match) => match + SIGNING_CONFIG);
  return replace(
    result,
    /(buildTypes \{[\s\S]*?\brelease \{[\s\S]*?)signingConfig signingConfigs\.debug/,
    '$1signingConfig hasUploadKey ? signingConfigs.release : signingConfigs.debug',
  );
}

/** The release app is offline, but a debug build still loads its code from the network. */
function withDebugInternet(config) {
  return withDangerousMod(config, [
    'android',
    (modConfig) => {
      for (const variant of ['debug', 'debugOptimized']) {
        const file = path.join(
          modConfig.modRequest.platformProjectRoot,
          `app/src/${variant}/AndroidManifest.xml`,
        );
        if (!fs.existsSync(file)) {
          continue;
        }
        const manifest = fs.readFileSync(file, 'utf8');
        if (!manifest.includes('android.permission.INTERNET')) {
          const added = '<uses-permission android:name="android.permission.INTERNET"/>';
          fs.writeFileSync(file, replace(manifest, /<application/, `${added}\n\n    <application`));
        }
      }
      return modConfig;
    },
  ]);
}

module.exports = function withPlayRelease(config) {
  const signed = withAppBuildGradle(config, (modConfig) => {
    modConfig.modResults.contents = addReleaseSigning(modConfig.modResults.contents);
    return modConfig;
  });
  return withDebugInternet(signed);
};
module.exports.addReleaseSigning = addReleaseSigning;

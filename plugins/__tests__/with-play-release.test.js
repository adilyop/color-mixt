/* global it, expect */
const { addReleaseSigning } = require('../with-play-release');

const GRADLE = `android {
    signingConfigs {
        debug {
        }
    }
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        release {
            signingConfig signingConfigs.debug
        }
    }
}
`;

it('signs only the release build with the upload key', () => {
  const result = addReleaseSigning(GRADLE);
  expect(result).toContain('signingConfig hasUploadKey ? signingConfigs.release');
  expect(result).toMatch(/debug \{\r?\n\s+signingConfig signingConfigs\.debug\r?\n/);
});

it('refuses an unexpected build file', () => {
  expect(() => addReleaseSigning('android {}')).toThrow('with-play-release');
});

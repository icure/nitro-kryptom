# Development notes

Notes on how to setup the environment for developing the package

## Setting up IDEs

### Use the example app as working directory for IDEs.

If you try to open nitro-kryptom with android studio or xcode to edit the nitro module implementation the project will not import correctly. 

To edit kotlin / android sources use android studio, opening `nitro-kryptom-example/android`

To edit swift / ios sources, or c++ / common sources use xcode, opening `nitro-kryptom-example/ios/nitrokryptomexample.xcworkspace`

Important: to edit c++ files from xcode you will need to run pod install on `nitro-kryptom-example/ios`, otherwise you might not see them or might not get proper intellisense support.

### Using nvm

If you use nvm, when trying to open the project on android studio, you might get errors like

```
Caused by: java.io.IOException: Cannot run program "node" (in directory "*/nitro-kryptom/example/android"): error=2, No such file or directory
```

A way of solving this is opening android studio from the command line:

```bash
cd ./nitro-kryptom-example/android
open -a "Android Studio" .
```

### Use verdaccio to link the module to example

Linking the example app to `nitro-kryptom` as a file npm package seem to cause some issues (at least on android).

You might need to use verdaccio or other local npm regisrty to publish temporarily development versions of the module while working on it.

Note that if you do that the files you edit from the IDEs will be the files in `nitro-kryptom-example/node_modules`, and not in `nitro-kryptom`, so you will have to manually copy them afterwards.

## Adding openssl dependency

The configurations for the openssl dependency are tracked so there is no need to do any change on your clone/fork.

The dependency to openssl is managed by cocoapods on ios and a gradle package on android; on android it is also required to update the CMakeLists configuration.

Noting down the relevant configurations for future reference.

In nitro-kryptom/android/build.gradle add dependency

```
  implementation 'io.github.ronickg:openssl:3.3.3'
```

In nitro-kryptom/android/CMakeLists.txt

```
find_library(LOG_LIB log)
find_package(openssl REQUIRED CONFIG) # Add this

# Link all libraries together
target_link_libraries(
    ${PACKAGE_NAME}
    ${LOG_LIB}
    android
    openssl::crypto                          # Add this
    openssl::ssl                             # Add this
)
```

In nitro-kryptom/NitroKryptom.podspec

```
  s.dependency 'React-callinvoker'
  s.dependency 'OpenSSL-Universal', '3.3.3001' # Add this
  install_modules_dependencies(s)
```

### Adding new c++ files

After creating a new cpp file:

- run pod install on `nitro-kryptom-example/ios`, otherwise you might not see them or might not get proper intellisense support.
- Add it to the `nitro-kryptom/android/CMakeLists.txt` `add_library` part
```
# Define C++ library and add all sources
add_library(${PACKAGE_NAME} SHARED
        src/main/cpp/cpp-adapter.cpp
        ../cpp/HybridDigest.cpp
        # add here
)
```

## Building a release APK

To build release apk for benchmark run assemble release then install on example/android:

```bash
./gradlew assembleRelease
adb install app/build/outputs/apk/release/app-release.apk
```

## Design notes

### Copy kotlin arrays immediately

If we have to implement kotlin methods that return an ArrayBuffer, the js interface should immediately copy the arraybuffer result coming fom native into a different arraybuffer.

If we don't do this it seems to mess with the garbage collection and can crash the app: in a silly benchmark I was keeping an array of 10k arraybuffer, which could be garbage collected after each benchmark, but after running a few times in a row the app was crashing due to issues with JNI.

Switching to a system were I was immediately copying the array coming from native and then keeping only the copied arraybuffers in the array of 10k elements seemed to have solved the issue.

### Careful using arraybuffers in promises

JS can garbage collect arraybuffers while they are in use by c++ Promise::async lambdas, and you might need to copy them before the async method (https://nitro.margelo.com/docs/types/array-buffers).

Note that even the following is not safe:

```javascript
function (arraybuffer) {
  const res = await hybrid.useArrayBuffer(arraybuffer);
  // Technically arraybuffer is in scope but since we are not using it some js engines may have already garbage collected...
  return res;
}
```

To minimize number of copies we are currently using Promise::asnyc only for RSA. Other cryptographic methods should be fast enough, so we are returning Promise::resolved after calculating the result synchronously.

## Troubleshooting

### Version of nitro kryptom module in example app is not updated

Sometimes the changes to the nitro-kryptom module don't seem to be properly reflected in the example app.

If that is the case try removing the dependency, running npm install, then readding and npm install again.

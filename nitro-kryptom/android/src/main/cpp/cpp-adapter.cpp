#include <jni.h>
#include "NitroKryptomOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::nitrokryptom::initialize(vm);
}

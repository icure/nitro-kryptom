project(NitroKryptom)
cmake_minimum_required(VERSION 3.9.0)

set (PACKAGE_NAME NitroKryptom)
set (CMAKE_VERBOSE_MAKEFILE ON)
set (CMAKE_CXX_STANDARD 20)

# Define C++ library and add all sources
add_library(${PACKAGE_NAME} SHARED
        src/main/cpp/cpp-adapter.cpp
        ../cpp/Conversion.cpp
        ../cpp/HybridAes.cpp
        ../cpp/HybridDigest.cpp
        ../cpp/HybridHmac.cpp
        ../cpp/HybridRsa.cpp
        ../cpp/HybridStrongRandom.cpp
)

# Add Nitrogen specs :)
include(${CMAKE_SOURCE_DIR}/../nitrogen/generated/android/NitroKryptom+autolinking.cmake)

# Set up local includes
include_directories(
        "src/main/cpp"
        "../cpp"
)

find_library(LOG_LIB log)
find_package(openssl REQUIRED CONFIG)

# Link all libraries together
target_link_libraries(
        ${PACKAGE_NAME}
        ${LOG_LIB}
        android                                   # <-- Android core
        openssl::crypto                           # <-- OpenSSL   (Crypto)
        openssl::ssl                              # <-- OpenSSL   (SSL)
)

if(NOT TARGET hermes-engine::libhermes)
add_library(hermes-engine::libhermes SHARED IMPORTED)
set_target_properties(hermes-engine::libhermes PROPERTIES
    IMPORTED_LOCATION "/Users/reg/.gradle/caches/8.13/transforms/191d76055ee93e2141bf06be89419ae3/transformed/hermes-android-0.79.6-debug/prefab/modules/libhermes/libs/android.arm64-v8a/libhermes.so"
    INTERFACE_INCLUDE_DIRECTORIES "/Users/reg/.gradle/caches/8.13/transforms/191d76055ee93e2141bf06be89419ae3/transformed/hermes-android-0.79.6-debug/prefab/modules/libhermes/include"
    INTERFACE_LINK_LIBRARIES ""
)
endif()


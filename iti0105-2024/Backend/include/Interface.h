#pragma once
#include <memory>
#include <restbed>
using namespace std;
using namespace restbed;
namespace Interface {
    class ResourceManager {
        public: virtual shared_ptr<Resource> get_resource() const = 0;
    };
    class ServiceSettings {
        public: virtual shared_ptr<Settings> get_settings() const = 0;
    };
    class Service {
        public: virtual void start() = 0;
    };
}
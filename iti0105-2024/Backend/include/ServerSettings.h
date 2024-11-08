#pragma once
#include "Interface.h"
class ServerService : public Interface::Service {
    public:
        ServerService(const shared_ptr<Interface::ResourceManager>& resource_manager, const shared_ptr<Interface::ServiceSettings> &service_settings);
        void start() final;
    private:
        restbed::Service _service;
        shared_ptr<Interface::ServiceSettings> _settings_factory;
};
class ServerSettings : public Interface::ServiceSettings {
    public:
        ServerSettings();
        shared_ptr<Settings> get_settings() const final;
    private:
        std::shared_ptr<Settings> _settings;
};
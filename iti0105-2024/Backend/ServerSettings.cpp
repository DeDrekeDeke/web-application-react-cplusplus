#include "ServerSettings.h"
ServerService::ServerService(const shared_ptr<Interface::ResourceManager>& resource_manager, const shared_ptr<Interface::ServiceSettings> &service_settings) {
    _settings_factory = service_settings;
    _service.publish(resource_manager->get_resource());
}
void ServerService::start() {
    _service.start(_settings_factory->get_settings());
}
ServerSettings::ServerSettings() {
    _settings = make_shared<Settings>();
    _settings->set_bind_address("127.0.0.1");
    _settings->set_port(8080);
    _settings->set_default_header("Connection", "close");
    _settings->set_default_header("Access-Control-Allow-Origin", "http://localhost:3000");
    _settings->set_default_header("Access-Control-Allow-Headers", "Origin, Content-Type, Accept");
    _settings->set_default_header("Content-Type", "application/json");
    _settings->set_default_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
}
shared_ptr<Settings> ServerSettings::get_settings() const {
    return _settings;
}

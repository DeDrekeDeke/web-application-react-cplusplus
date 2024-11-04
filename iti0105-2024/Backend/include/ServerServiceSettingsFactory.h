#pragma once
#include "IServiceSettingsFactory.h"
class SettingsFactory : public IServiceSettingsFactory {
    public:
        SettingsFactory();
        shared_ptr<Settings> get_settings() const final;
    private:
        std::shared_ptr<Settings> _settings;
};
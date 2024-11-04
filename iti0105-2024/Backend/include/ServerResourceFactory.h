#pragma once
#include <string>
#include <tuple>
#include "IResourceFactory.h"
class ServerResourceFactory : public IResourceFactory {
    public:
        ServerResourceFactory();
        shared_ptr<Resource> get_resource() const final;
    private:
        string answercheck(string value, string operation);
        tuple<string, string> get_path_parameters(const shared_ptr<Session> session) const;
        string to_json(string result);
        void get_handler(const shared_ptr<Session> session);
        shared_ptr<Resource> _resource;
};
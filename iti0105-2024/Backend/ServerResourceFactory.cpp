#include "ServerResourceFactory.h"
#include <sstream>
#include "json.hpp"
#include<iostream>
using namespace nlohmann;
ServerResourceFactory::ServerResourceFactory() {
    _resource = make_shared<Resource>();
    _resource->set_path(
        "/{operation: login}"
        "/{value: .*}");
    _resource->set_method_handler("GET", 
        [&](const auto session) {
            get_handler(session);
        });
}
shared_ptr<Resource> ServerResourceFactory::get_resource() const {
        return _resource;
}
string ServerResourceFactory::answercheck(string value, string operation) {
    std::cout << value << endl;
    if (value == "Kartech") {
        return "approved";
    }
    return "declined";
}
tuple<string, string> ServerResourceFactory::get_path_parameters(
        const shared_ptr<Session> session) const {
    const auto& request = session->get_request();
    const auto operation = request->get_path_parameter("operation");
    auto value = request->get_path_parameter("value");
    return {value, operation};
}
string ServerResourceFactory::to_json(string result) {
    ostringstream str_stream;
    str_stream << result;
    json jsonResult = {
        {"result", str_stream.str()}
    };
    return jsonResult.dump();
}
void ServerResourceFactory::get_handler(const shared_ptr<Session> session) {
    const auto [value, operation] = get_path_parameters(session);
    auto result = answercheck(value, operation);
    auto content = to_json(result);
    session->close(OK, content, 
        {{"Content-Length", to_string(content.size())}});
}
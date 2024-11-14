#include "ServerFunctions.h"
#include "Database.h"
#include <string>
#include <iostream>
using namespace std;
string login(const string& email, const string& password) {
    if (email.empty() || password.empty() || !does_account_exist(email)) {
        return "error";
    }
    if (json login_json = read_from_credentials(email); login_json["password"] == password) {
        return "approved";
    }
    return "declined";
}
string signup(const string& email, const string& password, const string& nickname) {
    if (does_account_exist(email)) {
        return "error";
    }
    write_to_credentials(email, password, nickname);
    return "approved";
}
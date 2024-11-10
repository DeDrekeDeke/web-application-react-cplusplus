#include "ServerFunctions.h"
#include "Database.h"
#include <string>
#include <iostream>
using namespace std;
string login(const string& uniid, const string& password) {
    if (!does_account_exist(uniid)) {
        return "error";
    }
    if (json login_json = read_from_credentials(uniid); login_json["password"] == password) {
        return "approved";
    }
    return "declined";
}
string signup(const string& uniid, const string& password, const string& nickname) {
    if (does_account_exist(uniid)) {
        return "error";
    }
    write_to_credentials(uniid, password, nickname);
    return "approved";
}
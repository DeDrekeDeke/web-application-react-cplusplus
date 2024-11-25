#pragma once
#include <string>
using namespace std;
string login(const string& email, const string& password);
string sign_up(const string& email, const string& password, const string& nickname);
string token_authentication(const string& received_token);
void logoff(const string& received_token);
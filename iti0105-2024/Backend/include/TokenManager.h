#pragma once
#include <string>
using namespace std;
string create_token(const string& email);
bool authenticate_token(const string& token);
void remove_specific_token(const string& token);
string who_owns_token(const string &token);

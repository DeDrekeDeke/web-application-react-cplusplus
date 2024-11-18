#pragma once
#include <string>
using namespace std;
string create_token();
bool authenticate_token(const string& token);

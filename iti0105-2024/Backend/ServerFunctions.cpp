#include "ServerFunctions.h"
#include <string>
#include <iostream>
using namespace std;
string login(const string& value) {
    cout << value << endl;
    if (value == "Kartech") {
        return "approved";
    }
    return "declined";
}
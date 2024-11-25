#include <algorithm>
#include <Database.h>
#include <string>
#include <vector>
#include <random>
#include "json.hpp"
using namespace std;
using namespace nlohmann;
vector<string> collections = {"Teachers", "Basketball"};
string random_collection() {
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<vector<string>::size_type> roll(0, collections.size()-1);
    return collections[roll(rg)];
}
char random_rarity() {
    vector<char> table;
    for (int i = 0; i < 60; i++) {
        table.push_back('C');
    }
    for (int i = 0; i < 20; i++) {
        table.push_back('U');
    }
    for (int i = 0; i < 15; i++) {
        table.push_back('R');
    }
    for (int i = 0; i < 4; i++) {
        table.push_back('E');
    }
    for (int i = 0; i < 1; i++) {
        table.push_back('L');
    }
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<vector<char>::size_type> roll(0, 99);
    shuffle(table.begin(), table.end(), rg);

    return table[roll(rg)];
}
string random_card(const string &email, const string &collection) {
    const char rarity = random_rarity();
    json file = get_inventory(email, collection);
    vector<string> cards;
    for (auto &[card, val] : file.items()) {
        if (card[collection.size()+1] == rarity) {
            cards.push_back(card);
        }
    }
    if (cards.empty()) {
        if (collection == "Teachers") {
            return "Teachers-C-AgoLuberg";
        }
        return "Basketball-E-Varrak";
    }
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<vector<string>::size_type> roll(0, cards.size()-1);
    return cards[roll(rg)];
}
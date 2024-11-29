#include <algorithm>
#include <Database.h>
#include <string>
#include <vector>
#include <random>
#include "json.hpp"
#include <iostream>
using namespace std;
using namespace nlohmann;
vector<string> collections = {"Teachers", "Basketball"};
vector<char> table;
string random_collection() {
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<vector<string>::size_type> roll(0, collections.size()-1);
    return collections[roll(rg)];
}
void generate_table() {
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
    shuffle(table.begin(), table.end(), rg);
}
char random_rarity() {
    if (table.empty()) {
        generate_table();
    }
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<vector<char>::size_type> roll(0, 99);
    return table[roll(rg)];
}
string random_card(const string &email, const string &collection) {
    const char rarity = random_rarity();
    json file = get_inventory(email, collection);
    vector<string> cards;
    for (auto [card, val] : file.items()) {
        cards.push_back(card);
    }
    for (auto &card : cards) {
        if (card[collection.size()+1] == rarity) {
            cards.push_back(card);
        }
    }
    if (cards.empty()) {
        if (collection == "Teachers") {
            return "Teachers-C-AgoLuberg";
        }
        return "Basketball-C-Tassa";
    }
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<vector<string>::size_type> roll(0, cards.size()-1);
    return cards[roll(rg)];
}
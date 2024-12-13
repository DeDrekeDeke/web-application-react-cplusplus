#include <algorithm>
#include <Database.h>
#include <string>
#include <vector>
#include <random>
#include "json.hpp"
#include <iostream>
using namespace std;
using namespace nlohmann;
vector<string> collections = {"Teachers", "Basketball", "Christmas", "Taltech"};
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
vector<string> random_card(const string &email, const string &collection) {
    json file = get_inventory(email, collection);
    vector<string> cards;
    for (auto it = file.begin(); it != file.end(); ++it) {
        cards.push_back(it.key());
    }
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<vector<string>::size_type> roll(0, 99);
    vector<string> result;
    for (int co = 0; co < 3; co++) {
        const char rarity = random_rarity();
        vector<string> selected_cards;
        for (auto &card : cards) {
            if (card.size() <= collection.size()+1) {
                continue;
            }
            if (card[collection.size()+1] == rarity) {
                selected_cards.push_back(card);
            }
        }
        if (selected_cards.empty()) {
            if (collection == "Teachers") {
                result.emplace_back("Teachers-C-AgoLuberg");
            } else {
                result.emplace_back("Basketball-C-Tassa");
            }
        } else {
            result.emplace_back(selected_cards[roll(rg) % selected_cards.size()]);
        }
    }
    return result;
}
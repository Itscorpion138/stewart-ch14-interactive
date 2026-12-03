// Lesson content. Code uses String.raw so "\n" stays literal.
const R = String.raw;

window.LESSONS = [
{ n:0, title:"Setup & the mental model", sub:"compiled, typed, fast",
  blocks:[
  {t:'txt', h:`<p>Python reads your file and runs it line by line through an <b>interpreter</b>. C++ first goes through a <b>compiler</b> that turns the whole program into machine code, and then you run that program. This one difference explains most of what follows:</p>
  <ul><li><b>Static types</b>: every variable's type is known before the program runs, so <code>x = "hi"</code> after <code>int x</code> is a compile error rather than a surprise at runtime.</li>
  <li><b>Speed</b>: no interpreter in the loop. Simple C++ is often 10 to 100 times faster, which is why algorithm courses and contests love it.</li>
  <li><b>Responsibility</b>: C++ trusts you. Reading past the end of an array is not an exception. It's <i>undefined behavior</i>, meaning anything can happen.</li></ul>`},
  {t:'cmp', title:"Running a program", same:false,
   py:R`# save as main.py
python3 main.py`,
   cpp:R`# save as main.cpp, compile, then run
g++ -std=c++17 -O2 -Wall -Wextra main.cpp -o main
./main`,
   note:"Edit → compile → run. If compiling fails, read the FIRST error message; later ones are often side effects."},
  {t:'code', title:"Debug build (catches out-of-bounds & overflow at runtime)", cpp:R`g++ -std=c++17 -g -fsanitize=address,undefined main.cpp -o main`},
  {t:'tip', h:`No compiler on your phone? Use <a href="https://godbolt.org" target="_blank" rel="noopener">Compiler Explorer</a> or <a href="https://www.onlinegdb.com/online_c++_compiler" target="_blank" rel="noopener">OnlineGDB</a> in the browser. On a PC: install g++ (MinGW/MSYS2 on Windows, <code>build-essential</code> on Linux, Xcode tools on Mac).`},
  {t:'quiz', id:'L0-q1', q:"You change one line in main.cpp. What must happen before ./main shows the change?",
   opts:["Nothing, it updates automatically","Recompile with g++","Restart the terminal","Delete main.py"], a:1,
   ex:"The executable is a frozen snapshot of your code. Change the source, compile again. (Python has no such step because it re-reads the .py file every run.)"}
  ],
  cards:[["python3 main.py","g++ main.cpp -o main && ./main"],["dynamic types","static types, checked at compile time"],["IndexError","undefined behavior (no check!)"]]
},
{ n:1, title:"Hello, structure", sub:"main, semicolons, braces",
  blocks:[
  {t:'cmp', title:"Hello world", same:false,
   py:R`print("Hello")`,
   cpp:R`#include <iostream>   // brings in std::cout

int main() {          // execution starts here
    std::cout << "Hello\n";
    return 0;         // 0 = success
}`,
   note:"Blocks use { } instead of indentation (indent anyway, for humans). Every statement ends with ;. Comments are // and /* */."},
  {t:'txt', h:`<p><code>std::</code> is a <b>namespace</b>, like a module prefix (<code>math.sqrt</code>). Writing <code>using namespace std;</code> lets you drop it. That's fine for practice and contests, but avoid it in header files of real projects.</p>`},
  {t:'code', title:"Shorter style you'll see in algorithm code", cpp:R`#include <bits/stdc++.h>   // g++ only: includes everything
using namespace std;

int main() {
    cout << "Hello" << " " << 42 << '\n';
}`},
  {t:'quiz', id:'L1-q1', q:"What's missing?", code:R`int main() { std::cout << "Hi" }`,
   opts:["The return statement","A semicolon after \"Hi\"","Parentheses around \"Hi\"","Nothing"], a:1,
   ex:"Statements end with <code>;</code>. <code>return 0;</code> is optional in <code>main</code> only, where it's added for you."}
  ],
  cards:[["print(a, b)","cout << a << ' ' << b << '\\n';"],["indentation","{ braces }"],["import math","#include <cmath>"]]
},
{ n:2, title:"Variables & types", sub:"int, long long, double, auto",
  blocks:[
  {t:'cmp', title:"Declaring variables", same:false,
   py:R`x = 5
big = 10**18
pi = 3.14
c = 'a'          # just a 1-char str
ok = True
s = "hi"`,
   cpp:R`int x = 5;               // 32-bit: about ±2.1e9
long long big = 1e18;    // 64-bit: about ±9.2e18
double pi = 3.14;
char c = 'a';            // single quotes = one char
bool ok = true;
string s = "hi";         // double quotes = string
auto y = x * 2;          // compiler infers int
const int MOD = 1e9 + 7; // cannot change`,
   note:"Python ints grow forever. C++ ints have a FIXED size, which is the #1 source of wrong answers in algorithm problems."},
  {t:'quiz', id:'L2-q1', q:"What prints?", code:R`int a = 7, b = 2;
cout << a / b << " " << a % b;`,
   opts:["3.5 1","3 1","4 1","3 -1"], a:1, ex:"int / int is integer division in C++ (like Python's //). 7 / 2 = 3, remainder 1."},
  {t:'quiz', id:'L2-q2', q:"Negative numbers: what prints?", code:R`cout << -7 / 2 << " " << -7 % 2;`,
   opts:["-4 1","-3 -1","-3 1","-4 -1"], a:1,
   ex:"C++ truncates toward zero: -3.5 → -3, and the remainder takes the sign of the left side: -1. Python floors: <code>-7 // 2 == -4</code> and <code>-7 % 2 == 1</code>. For a safe modulo in C++, use <code>((a % m) + m) % m</code>."},
  {t:'quiz', id:'L2-q3', q:"What prints?", code:R`double d = 7 / 2;
cout << d;`,
   opts:["3.5","3","4","Compile error"], a:1,
   ex:"<code>7 / 2</code> is computed first as int / int = 3, and THEN stored in a double. Write <code>7.0 / 2</code> to get 3.5."},
  {t:'quiz', id:'L2-q4', q:"What happens?", code:R`int x = 2147483647;
x = x + 1;`,
   opts:["x becomes 2147483648","Undefined behavior; usually shows -2147483648","OverflowError is raised","x becomes 0"], a:1,
   ex:"Signed overflow is undefined behavior. On typical machines it wraps to -2147483648, but the compiler is allowed to assume it never happens. Use <code>long long</code> whenever values can pass about 2×10<sup>9</sup>."},
  {t:'lab', name:'integer'}
  ],
  cards:[["x = 5","int x = 5;"],["10**18","long long (1e18)"],["7 // 2","7 / 2 (ints; but sign rules differ!)"],["7 / 2  → 3.5","7.0 / 2"],["float","double"]]
},
{ n:3, title:"Input & output", sub:"cin, getline, fast IO",
  blocks:[
  {t:'cmp', title:"Read n, then n numbers", same:true,
   py:R`n = int(input())
a = list(map(int, input().split()))
print(sum(a))`,
   cpp:R`int n;
cin >> n;
vector<int> a(n);
for (auto& x : a) cin >> x;   // & = write into the vector
long long sum = 0;
for (int x : a) sum += x;
cout << sum << '\n';`,
   note:"cin >> skips spaces AND newlines, so it doesn't care how the numbers are split across lines (like reading all tokens)."},
  {t:'cmp', title:"A whole line", same:false,
   py:R`line = input()`,
   cpp:R`string line;
getline(cin, line);
// after a cin >> x, a '\n' is left behind:
cin >> n;
cin.ignore();          // skip it first
getline(cin, line);`,
   note:"Mixing cin >> and getline is the classic trap: getline reads the leftover empty line."},
  {t:'code', title:"Fast IO (put at the top of main for big inputs)", cpp:R`ios::sync_with_stdio(false);
cin.tie(nullptr);
// and print '\n' instead of endl (endl also flushes = slow)`},
  {t:'quiz', id:'L3-q1', q:"Input is \"3 4\" on ONE line. After <code>cin >> a >> b;</code>, what are a and b?",
   opts:["a=34, b=0","a=3, b=4","Error: b is on the same line","a=\"3 4\""], a:1, ex:"cin >> reads whitespace-separated tokens, like <code>input().split()</code>."}
  ],
  cards:[["int(input())","int n; cin >> n;"],["input()","getline(cin, s);"],["input().split()","cin >> a >> b >> c;"],["print(x)","cout << x << '\\n';"]]
},
{ n:4, title:"Control flow", sub:"if, for, while",
  blocks:[
  {t:'cmp', title:"Conditions", same:true,
   py:R`if x > 0 and y > 0:
    print("both")
elif not ok:
    print("no")
else:
    print("else")
v = a if a > b else b`,
   cpp:R`if (x > 0 && y > 0) {
    cout << "both\n";
} else if (!ok) {
    cout << "no\n";
} else {
    cout << "else\n";
}
int v = (a > b) ? a : b;`},
  {t:'cmp', title:"Loops", same:true,
   py:R`for i in range(n): ...
for i in range(n-1, -1, -1): ...
for x in v: ...
while n > 0:
    n //= 10`,
   cpp:R`for (int i = 0; i < n; i++) { ... }
for (int i = n - 1; i >= 0; i--) { ... }
for (int x : v) { ... }
while (n > 0) {
    n /= 10;
}
do { ... } while (cond);   // runs at least once`,
   note:"for (start; condition; step). break and continue work like Python. There's no for-else."},
  {t:'quiz', id:'L4-q1', q:"What prints?", code:R`for (int i = 0; i < 5; i += 2) cout << i;`, opts:["01234","024","0246","135"], a:1, ex:"i = 0, 2, 4, then 6 fails the condition. Python: <code>range(0, 5, 2)</code>."},
  {t:'bug', q:"This always prints \"five\". Tap the buggy line.", lines:["int x = 3;","if (x = 5) {","    cout << \"five\";","}"], bad:1,
   fix:"if (x == 5) {", ex:"<code>=</code> assigns 5 to x and the result (5) counts as true. Python makes this a syntax error; C++ only warns (with -Wall)."}
  ],
  cards:[["and / or / not","&& / || / !"],["elif","else if"],["for i in range(n)","for (int i = 0; i < n; i++)"],["a if c else b","c ? a : b"]]
},
{ n:5, title:"Functions & references", sub:"value, &, const&",
  blocks:[
  {t:'cmp', title:"Defining functions", same:false,
   py:R`def add(a, b):
    return a + b

def greet(name="you"):
    print("hi", name)`,
   cpp:R`int add(int a, int b) {        // return type first
    return a + b;
}
void greet(string name = "you") {  // void = returns nothing
    cout << "hi " << name << '\n';
}
double add(double a, double b) { // overloading: same name,
    return a + b;                // different parameter types
}`},
  {t:'txt', h:`<p>The big new idea is <b>how arguments are passed</b>:</p>
  <ul><li><code>void f(int x)</code>: <b>by value</b>, f gets a copy, so changes don't escape. Passing a big vector this way copies all of it!</li>
  <li><code>void f(int&amp; x)</code>: <b>by reference</b>, x is another name for the caller's variable.</li>
  <li><code>void f(const vector&lt;int&gt;&amp; v)</code>: by reference but read-only. This is the normal way to pass big things.</li></ul>
  <p>Python always passes a reference to the object: mutating a list inside a function changes it outside, but <code>x = 10</code> just rebinds the local name.</p>`},
  {t:'quiz', id:'L5-q1', q:"What prints?", code:R`void f(int x) { x = 10; }
int main() { int a = 1; f(a); cout << a; }`, opts:["1","10","0","Compile error"], a:0, ex:"By value: f changed its own copy."},
  {t:'quiz', id:'L5-q2', q:"Now with a reference. What prints?", code:R`void f(int& x) { x = 10; }
int main() { int a = 1; f(a); cout << a; }`, opts:["1","10","0","Compile error"], a:1, ex:"<code>x</code> IS <code>a</code>. This is how you return several results, e.g. <code>void minmax(const vector&lt;int&gt;&amp; v, int&amp; lo, int&amp; hi)</code>."},
  {t:'code', title:"Recursion works the same", cpp:R`long long fact(int n) {
    if (n <= 1) return 1;        // base case
    return n * fact(n - 1);
}`}
  ],
  cards:[["def f(a, b):","int f(int a, int b) {"],["return None","void"],["mutate list arg","vector<int>& v"],["read big arg","const vector<int>& v"]]
},
{ n:6, title:"Vectors", sub:"Python lists, but typed",
  blocks:[
  {t:'cmp', title:"Lists → vector", same:false,
   py:R`v = [0] * n
v = [3, 1, 2]
v.append(5)
v.pop()
len(v); v[-1]; not v
g = [[0]*m for _ in range(n)]`,
   cpp:R`vector<int> v(n, 0);
vector<int> v = {3, 1, 2};
v.push_back(5);
v.pop_back();
v.size(); v.back(); v.empty();
vector<vector<int>> g(n, vector<int>(m, 0));`,
   note:"One type per vector. No negative indexing: v[-1] is a bug, use v.back() or v[v.size()-1]."},
  {t:'quiz', id:'L6-q1', q:"What prints?", code:R`vector<int> v = {3, 1, 2};
v.push_back(5);
cout << v.size();`, opts:["3","4","5","Error"], a:1, ex:"Like <code>len(v)</code> after an append."},
  {t:'quiz', id:'L6-q2', q:"v has 4 elements. What does <code>v[10]</code> do?", opts:["Raises an exception like IndexError","Returns 0","Undefined behavior: no error guaranteed","Grows the vector"], a:2,
   ex:"<code>v[i]</code> is unchecked and fast. <code>v.at(i)</code> checks and throws <code>std::out_of_range</code>. Use the -fsanitize build while learning."},
  {t:'bug', q:"Tap the buggy line.", lines:["vector<int> v = {1, 2, 3};","int s = 0;","for (int i = 0; i <= v.size(); i++)","    s += v[i];"], bad:2,
   fix:"for (int i = 0; i < (int)v.size(); i++)", ex:"Off by one: valid indices are 0..size-1. Also, size() is unsigned, so comparing it with int triggers a warning; cast with <code>(int)</code>."}
  ],
  cards:[["[0]*n","vector<int> v(n, 0);"],["v.append(x)","v.push_back(x);"],["v[-1]","v.back()"],["len(v)","v.size()"],["2D list","vector<vector<int>> g(n, vector<int>(m));"]]
},
{ n:7, title:"Strings & chars", sub:"mutable strings, char math",
  blocks:[
  {t:'cmp', title:"Strings", same:false,
   py:R`s = "hello"
s[0]          # 'h' (a str)
s[1:4]        # 'ell'
s += "!"
str(42); int("42")
ord(c) - ord('a')`,
   cpp:R`string s = "hello";
s[0];             // 'h' (a char)
s.substr(1, 3);   // start, LENGTH → "ell"
s += "!";
to_string(42); stoi("42");
c - 'a'           // chars are small integers`,
   note:"C++ strings are mutable: s[0] = 'H' just works. substr takes (position, length), not (start, end)."},
  {t:'quiz', id:'L7-q1', q:"What prints?", code:R`string s = "hello";
s[0] = 'H';
cout << s;`, opts:["hello","Hello","Error: strings are immutable","H"], a:1, ex:"Allowed in C++. In Python, <code>s[0] = 'H'</code> raises TypeError."},
  {t:'quiz', id:'L7-q2', q:"What prints?", code:R`string s = "hello";
cout << s.substr(1, 3);`, opts:["el","ell","ello","hel"], a:1, ex:"Start at index 1, take 3 characters. Python equivalent: <code>s[1:4]</code>."},
  {t:'code', title:"Count letters (a very common pattern)", cpp:R`int cnt[26] = {};             // all zeros
for (char c : s) cnt[c - 'a']++;`}
  ],
  cards:[["s[a:b]","s.substr(a, b - a)"],["str(x)","to_string(x)"],["int(s)","stoi(s) / stoll(s)"],["ord(c)-ord('a')","c - 'a'"]]
},
{ n:8, title:"Memory, pointers, references", sub:"what Python hides",
  blocks:[
  {t:'txt', h:`<p>Local variables live on the <b>stack</b> and vanish when the function returns. Containers keep their elements on the <b>heap</b> and clean up after themselves. A <b>reference</b> (<code>int&amp; r = a;</code>) is a second name. A <b>pointer</b> (<code>int* p = &amp;a;</code>) is a variable that holds an address, and <code>*p</code> follows it.</p>
  <p>In Python, every name is already a reference to an object, and the garbage collector frees memory for you. In modern C++, you rarely use raw <code>new</code>/<code>delete</code>: prefer <code>vector</code>, <code>string</code>, and <code>unique_ptr</code>.</p>`},
  {t:'code', title:"Pointers in 5 lines", cpp:R`int a = 5;
int* p = &a;      // p holds a's address
*p = 9;           // write through it: a is now 9
int* q = nullptr; // points nowhere (like None)
auto box = make_unique<int>(7);  // heap int, freed automatically`},
  {t:'quiz', id:'L8-q1', q:"What prints?", code:R`int a = 5;
int* p = &a;
*p = 9;
cout << a;`, opts:["5","9","an address","Error"], a:1, ex:"p points at a, so writing <code>*p</code> writes a."},
  {t:'bug', q:"This compiles but is broken. Tap the line that causes it.", lines:["int& biggest(vector<int> v) {","    int m = *max_element(v.begin(), v.end());","    return m;","}"], bad:2,
   fix:"int biggest(const vector<int>& v) { ... return m; }  // return by value",
   ex:"It returns a reference to the local <code>m</code>, which is destroyed when the function ends: a <b>dangling reference</b>. Return small things by value."}
  ],
  cards:[["name = object ref","int& r = a; (alias)"],["None","nullptr"],["id(x)","&x (address)"],["garbage collector","RAII: containers free themselves"]]
},
{ n:9, title:"Structs & classes", sub:"your own types",
  blocks:[
  {t:'cmp', title:"A point type", same:false,
   py:R`from dataclasses import dataclass

@dataclass(order=True)
class Point:
    x: int
    y: int

    def norm2(self):
        return self.x**2 + self.y**2`,
   cpp:R`struct Point {
    int x, y;
    int norm2() const {          // const: doesn't modify
        return x * x + y * y;
    }
    bool operator<(const Point& o) const {  // enables sort()
        if (x != o.x) return x < o.x;
        return y < o.y;
    }
};
Point p{3, 4};
cout << p.norm2();   // 25`,
   note:"struct members are public by default, class members private. That's the only difference. There's no self: members are visible directly (this-> is the pointer to self)."},
  {t:'code', title:"class with a constructor", cpp:R`class Counter {
    int count = 0;              // private
public:
    Counter(int start) : count(start) {}   // constructor
    void inc() { count++; }
    int get() const { return count; }
};`}
  ],
  cards:[["class / @dataclass","struct { ... };"],["__init__","constructor Name(...) : member(v) {}"],["self.x","x (or this->x)"],["__lt__","operator<"]]
},
{ n:10, title:"STL containers", sub:"dict, set, heap, deque",
  blocks:[
  {t:'txt', h:`<table class="t"><tr><th>Python</th><th>C++</th><th>Ops cost</th></tr>
  <tr><td><code>dict</code></td><td><code>unordered_map&lt;K,V&gt;</code></td><td>avg O(1)</td></tr>
  <tr><td>dict, kept sorted by key</td><td><code>map&lt;K,V&gt;</code></td><td>O(log n)</td></tr>
  <tr><td><code>set</code></td><td><code>unordered_set</code> / <code>set</code> (sorted)</td><td>O(1) avg / O(log n)</td></tr>
  <tr><td><code>collections.deque</code></td><td><code>deque</code>, <code>queue</code>, <code>stack</code></td><td>O(1) ends</td></tr>
  <tr><td><code>heapq</code> (MIN-heap)</td><td><code>priority_queue</code> (MAX-heap!)</td><td>O(log n)</td></tr>
  <tr><td><code>tuple</code></td><td><code>pair&lt;A,B&gt;</code>, <code>tuple</code></td><td>-</td></tr></table>`},
  {t:'cmp', title:"Dictionary counting", same:false,
   py:R`cnt = {}
for w in words:
    cnt[w] = cnt.get(w, 0) + 1
if "a" in cnt: ...
for k, v in sorted(cnt.items()): ...`,
   cpp:R`map<string, int> cnt;
for (auto& w : words)
    cnt[w]++;                 // missing key starts at 0
if (cnt.count("a")) { ... }
for (auto& [k, v] : cnt) { ... }   // already sorted by key`},
  {t:'cmp', title:"Heaps", same:false,
   py:R`import heapq
h = []
heapq.heappush(h, 3)
heapq.heappop(h)   # smallest`,
   cpp:R`priority_queue<int> mx;          // top() = LARGEST
priority_queue<int, vector<int>, greater<int>> mn; // smallest
mn.push(3);
int s = mn.top(); mn.pop();      // top and pop are separate`},
  {t:'quiz', id:'L10-q1', q:"What prints?", code:R`priority_queue<int> pq;
pq.push(3); pq.push(1); pq.push(4);
cout << pq.top();`, opts:["1","3","4","Error"], a:2, ex:"Max-heap by default, the opposite of heapq."},
  {t:'quiz', id:'L10-q2', q:"What prints?", code:R`map<string, int> m;
m["x"];
cout << m.size();`, opts:["0","1","KeyError","Undefined"], a:1, ex:"<code>operator[]</code> INSERTS a default value (0) for a missing key. Python raises KeyError. To test without inserting, use <code>m.count(k)</code> or <code>m.find(k) != m.end()</code>."},
  {t:'lab', name:'picker'}
  ],
  cards:[["dict","unordered_map / map"],["heapq (min)","priority_queue (max!)"],["k in d","d.count(k)"],["deque()","deque<int> / queue<int>"],["for k,v in d.items()","for (auto& [k, v] : d)"]]
},
{ n:11, title:"Iterators & <algorithm>", sub:"sort, bisect, sum",
  blocks:[
  {t:'txt', h:`<p>STL algorithms work on a range <code>[begin, end)</code> given by <b>iterators</b>, which are like positions. <code>v.begin()</code> points at the first element and <code>v.end()</code> just past the last.</p>`},
  {t:'cmp', title:"Common operations", same:true,
   py:R`v.sort()
v.sort(reverse=True)
v.reverse()
sum(v); min(v); max(v)
v.count(3)
bisect_left(v, x)
bisect_right(v, x)
sorted(set(v))`,
   cpp:R`sort(v.begin(), v.end());
sort(v.begin(), v.end(), greater<int>());
reverse(v.begin(), v.end());
accumulate(v.begin(), v.end(), 0LL);   // <numeric>
*min_element(v.begin(), v.end());
count(v.begin(), v.end(), 3);
lower_bound(v.begin(), v.end(), x) - v.begin();
upper_bound(v.begin(), v.end(), x) - v.begin();
sort(...); v.erase(unique(v.begin(), v.end()), v.end());`},
  {t:'quiz', id:'L11-q1', q:"v = {1, 3, 3, 5}. What are lower_bound(3) and upper_bound(3) as indices?", opts:["1 and 2","1 and 3","2 and 3","0 and 3"], a:1,
   ex:"lower_bound: first element ≥ 3 → index 1. upper_bound: first element > 3 → index 3. Same as <code>bisect_left</code> and <code>bisect_right</code>. The range [1, 3) holds both 3s."},
  {t:'bug', q:"The sum is wrong for big inputs. Tap the line.", lines:["vector<int> v(200000, 1000000);","long long s = accumulate(v.begin(), v.end(), 0);","cout << s;"], bad:1,
   fix:"long long s = accumulate(v.begin(), v.end(), 0LL);", ex:"The result type follows the INITIAL value: <code>0</code> is int, so the sum overflows before reaching s. Use <code>0LL</code>."},
  {t:'code', title:"All permutations (itertools.permutations)", cpp:R`vector<int> p = {1, 2, 3};          // must start sorted
do {
    // use p
} while (next_permutation(p.begin(), p.end()));`}
  ],
  cards:[["v.sort()","sort(v.begin(), v.end())"],["bisect_left","lower_bound(...) - v.begin()"],["sum(v)","accumulate(b, e, 0LL)"],["itertools.permutations","next_permutation"]]
},
{ n:12, title:"Lambdas & templates", sub:"key functions, generics",
  blocks:[
  {t:'cmp', title:"Custom sorting", same:false,
   py:R`people.sort(key=lambda p: (-p[1], p[0]))
# by score desc, then name asc`,
   cpp:R`sort(people.begin(), people.end(),
     [](const pair<string,int>& a, const pair<string,int>& b) {
         if (a.second != b.second) return a.second > b.second;
         return a.first < b.first;
     });`,
   note:"Python gives a KEY; C++ gives a COMPARATOR that answers 'should a come before b?'. It must be strict: return false for equal elements (never use >= or <=)."},
  {t:'code', title:"Captures", cpp:R`int limit = 10;
auto small = [limit](int x) { return x < limit; };  // copy limit
int total = 0;
auto add = [&](int x) { total += x; };             // & = by reference
// [=] copies everything used, [&] references everything`},
  {t:'code', title:"Templates = one function for many types", cpp:R`template <typename T>
T maxOf(T a, T b) { return a > b ? a : b; }

maxOf(3, 7);         // T = int
maxOf(2.5, 1.0);     // T = double
// vector<T>, map<K,V> are templates too!`},
  {t:'quiz', id:'L12-q1', q:"Which comparator sorts in DESCENDING order correctly?", opts:["[](int a,int b){ return a >= b; }","[](int a,int b){ return a > b; }","[](int a,int b){ return b - a; }","[](int a,int b){ return a < b; }"], a:1,
   ex:"Strict comparison only. <code>&gt;=</code> breaks the rules (it can crash sort), and returning a number like Java's compareTo isn't how C++ works: any nonzero value means true."}
  ],
  cards:[["lambda x: x*2","[](int x){ return x * 2; }"],["key=...","comparator (a, b) → bool"],["generic function","template <typename T>"]]
},
{ n:13, title:"Complexity & speed", sub:"will it pass in 1 second?",
  blocks:[
  {t:'txt', h:`<p>A useful rough rule: plain C++ does on the order of <b>10<sup>8</sup> simple operations per second</b> (Python is often 10 to 100 times slower). Plug n into your algorithm's Big-O before you code:</p>
  <table class="t"><tr><th>n up to</th><th>usually OK</th></tr>
  <tr><td>10 – 12</td><td>O(n!)</td></tr><tr><td>20 – 25</td><td>O(2ⁿ)</td></tr><tr><td>500</td><td>O(n³)</td></tr><tr><td>5 000</td><td>O(n²)</td></tr><tr><td>10⁶</td><td>O(n log n)</td></tr><tr><td>10⁸</td><td>O(n), O(log n)</td></tr></table>`},
  {t:'lab', name:'complexity'},
  {t:'tip', h:`Performance hygiene: pass containers by <code>const&amp;</code>; use <code>long long</code> for sums and products; reserve memory with <code>v.reserve(n)</code>; very deep recursion (around 10⁶ levels) can overflow the stack, so switch to an explicit stack or loop.`},
  {t:'quiz', id:'L13-q1', q:"n = 200 000 and the time limit is 1 s. Which fits?", opts:["O(n²)","O(n log n)","O(2ⁿ)","O(n³)"], a:1,
   ex:"n log n ≈ 200 000 × 18 ≈ 3.6×10⁶, which is easy. n² = 4×10¹⁰ would take minutes."}
  ],
  cards:[["~10^8 ops/s","rough budget per second"],["n ≤ 5000","O(n²) is fine"],["n ≤ 10^6","aim for O(n log n)"]]
},
{ n:14, title:"Algorithm-ready toolkit", sub:"patterns you'll reuse",
  blocks:[
  {t:'code', title:"Template for practice problems", cpp:R`#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<ll> a(n);
    for (auto& x : a) cin >> x;
    // solve
    cout << "answer" << '\n';
}`},
  {t:'cmp', title:"Prefix sums: range sum in O(1)", same:true,
   py:R`pre = [0] * (n + 1)
for i in range(n):
    pre[i+1] = pre[i] + a[i]
# sum of a[l..r] inclusive:
s = pre[r+1] - pre[l]`,
   cpp:R`vector<ll> pre(n + 1, 0);
for (int i = 0; i < n; i++)
    pre[i + 1] = pre[i] + a[i];
// sum of a[l..r] inclusive:
ll s = pre[r + 1] - pre[l];`},
  {t:'cmp', title:"Binary search on the answer", same:true,
   py:R`lo, hi = 0, 10**18
while lo < hi:
    mid = (lo + hi) // 2
    if ok(mid): hi = mid
    else: lo = mid + 1
# lo = smallest x with ok(x)`,
   cpp:R`ll lo = 0, hi = 1e18;
while (lo < hi) {
    ll mid = lo + (hi - lo) / 2;   // avoids overflow
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
}
// lo = smallest x with ok(x)`},
  {t:'cmp', title:"Two pointers: longest window with sum ≤ K (non-negative a)", same:true,
   py:R`best = s = l = 0
for r in range(n):
    s += a[r]
    while s > K:
        s -= a[l]; l += 1
    best = max(best, r - l + 1)`,
   cpp:R`ll s = 0; int best = 0, l = 0;
for (int r = 0; r < n; r++) {
    s += a[r];
    while (s > K) s -= a[l++];
    best = max(best, r - l + 1);
}`},
  {t:'cmp', title:"Graph + BFS (shortest path in unweighted graph)", same:true,
   py:R`from collections import deque
adj = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    adj[u].append(v); adj[v].append(u)
dist = [-1] * n
dist[0] = 0
q = deque([0])
while q:
    u = q.popleft()
    for v in adj[u]:
        if dist[v] == -1:
            dist[v] = dist[u] + 1
            q.append(v)`,
   cpp:R`vector<vector<int>> adj(n);
for (int i = 0; i < m; i++) {
    int u, v; cin >> u >> v;
    adj[u].push_back(v); adj[v].push_back(u);
}
vector<int> dist(n, -1);
dist[0] = 0;
queue<int> q; q.push(0);
while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u])
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
}`},
  {t:'cmp', title:"DFS (recursive)", same:true,
   py:R`visited = [False] * n
def dfs(u):
    visited[u] = True
    for v in adj[u]:
        if not visited[v]:
            dfs(v)`,
   cpp:R`vector<bool> visited(n, false);
void dfs(int u) {          // adj & visited global here
    visited[u] = true;
    for (int v : adj[u])
        if (!visited[v]) dfs(v);
}
// or a recursive lambda (C++14+):
// auto go = [&](auto&& self, int u) -> void { ... self(self, v); };`},
  {t:'tip', h:`Debugging: print to <code>cerr</code> (ignored by judges), use <code>assert(cond);</code>, and compile with <code>-fsanitize=address,undefined</code> to catch out-of-range and overflow bugs immediately.`}
  ],
  cards:[["deque.popleft()","q.front(); q.pop();"],["[[] for _ in range(n)]","vector<vector<int>> adj(n);"],["(lo+hi)//2","lo + (hi - lo) / 2"],["sys.stderr","cerr"]]
},
{ n:15, title:"Ready for algorithms?", sub:"checklist & final exam",
  blocks:[ {t:'checklist'}, {t:'exam'}, {t:'txt', h:`<h3>What to learn next, in order</h3>
  <ol><li>Recursion & backtracking (subsets, permutations, N-Queens)</li><li>Sorting algorithms (merge sort, quicksort, counting sort) and why O(n log n) is the limit for comparison sorts</li><li>Binary search, including on the answer</li><li>Stacks, queues, and monotonic stacks</li><li>Graphs: BFS, DFS, Dijkstra, topological sort, DSU</li><li>Greedy algorithms and exchange arguments</li><li>Dynamic programming (knapsack, LIS, grid paths)</li></ol>
  <p>Practice: <a href="https://cses.fi/problemset/" target="_blank" rel="noopener">CSES Problem Set</a> · <a href="https://codeforces.com" target="_blank" rel="noopener">Codeforces</a> · <a href="https://leetcode.com" target="_blank" rel="noopener">LeetCode</a> · <a href="https://quera.org" target="_blank" rel="noopener">Quera</a></p>`} ],
  cards:[]
}
];

window.CHEAT = [
["print(x)","cout << x << '\\n';"],["x = int(input())","int x; cin >> x;"],["input()","getline(cin, s);"],
["x = 5","int x = 5;  /  auto x = 5;"],["10**18","long long x = 1e18;"],["a // b","a / b (truncates toward 0!)"],["a % b (sign of b)","a % b (sign of a!)"],
["True / False / None","true / false / nullptr"],["and or not","&& || !"],["elif","else if"],["a if c else b","c ? a : b"],
["for i in range(n)","for (int i = 0; i < n; i++)"],["for x in v","for (auto x : v)"],["def f(a):","int f(int a) {"],
["list","vector<int>"],["v.append(x)","v.push_back(x)"],["v.pop()","v.pop_back()"],["len(v)","(int)v.size()"],["v[-1]","v.back()"],
["s[a:b]","s.substr(a, b - a)"],["str(n) / int(s)","to_string(n) / stoi(s)"],["dict","unordered_map<K,V> / map<K,V>"],["k in d","d.count(k)"],
["set","unordered_set<T> / set<T>"],["deque","deque<T>, queue<T>, stack<T>"],["heapq (min-heap)","priority_queue<T, vector<T>, greater<T>>"],
["v.sort()","sort(v.begin(), v.end())"],["sorted(key=...)","sort(b, e, comparator)"],["bisect_left(v, x)","lower_bound(b, e, x) - b"],["sum(v)","accumulate(b, e, 0LL)"],
["max(a, b)","max(a, b)  (same types!)"],["lambda x: x + 1","[](int x){ return x + 1; }"],["tuple / (a, b)","pair<A,B> / tuple / {a, b}"],["math.sqrt","sqrt (<cmath>)"],["float('inf')","LLONG_MAX / 1e18"]
];

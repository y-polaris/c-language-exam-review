(function () {
  const T = window.TOPICS;

  T.push(
    /* ==================== 一维数组 ==================== */
    {
      id: 'array-max-min',
      category: '一维数组',
      title: '求最大 / 最小值及下标',
      tags: ['最大值', '最小值', '下标', '遍历'],
      level: 3,
      desc: '一次遍历维护当前最值和它所在的下标。时间复杂度 O(n)，空间 O(1)，是所有“找最值”题目的基础模板。',
      code: `int max = a[0], maxIdx = 0;   // 假设至少有一个元素
for (int i = 1; i < n; i++) {
    if (a[i] > max) {         // 找最小值改成 <
        max = a[i];
        maxIdx = i;
    }
}
printf("max = %d, index = %d\\n", max, maxIdx);`,
      tips: [
        '`max` 初始化为 `a[0]`，不要初始化为 0，否则全是负数时会出错。',
        '同时求最大值和最小值可以合并到一个循环：`if (a[i] > max)...; if (a[i] < min)...`。',
        '要求“第一个最大值”用 `>`；要求“最后一个最大值”用 `>=`。',
        '二维数组找最值同理，额外记录 `row`、`col` 即可。'
      ]
    },
    {
      id: 'array-second-max',
      category: '一维数组',
      title: '第二大值（次大值）',
      tags: ['次大值', '第二大', '最值'],
      level: 2,
      desc: '在不排序的前提下，用两个变量维护最大值和第二大值。只需要一次遍历，O(n)。',
      code: `// 前提：n >= 2，且元素不全相同
int max1, max2;
if (a[0] > a[1]) { max1 = a[0]; max2 = a[1]; }
else             { max1 = a[1]; max2 = a[0]; }

for (int i = 2; i < n; i++) {
    if (a[i] > max1) {
        max2 = max1;      // 原来的最大值降为第二大
        max1 = a[i];
    } else if (a[i] > max2 && a[i] != max1) {
        max2 = a[i];
    }
}
printf("second max = %d\\n", max2);`,
      tips: [
        '`a[i] != max1` 用来跳过与最大值重复的元素；如果题目允许“次大值等于最大值”，去掉这个条件。',
        '不排序也能做到 O(n)，排序后取 `a[n-2]` 则是 O(n log n)。',
        '如果数组元素可能全相同，需要先判断是否存在真正的次大值。',
        '求第二大下标时，同时维护 `maxIdx` 和 `secondIdx`。'
      ]
    },
    {
      id: 'array-sum-avg',
      category: '一维数组',
      title: '求和、平均值与条件计数',
      tags: ['求和', '平均', '计数', '统计'],
      level: 3,
      desc: '最基础的累计型遍历：一边求和，一边按条件计数，最后注意平均值的类型转换。',
      code: `long long total = 0;        // 数据大时用 long long 防溢出
int evenCnt = 0;

for (int i = 0; i < n; i++) {
    total += a[i];
    if (a[i] % 2 == 0) evenCnt++;   // 统计偶数个数
}

double avg = (double)total / n;     // 必须强转，否则是整数除法
printf("sum=%lld avg=%.2f even=%d\\n", total, avg, evenCnt);`,
      tips: [
        '`sum / n` 两边都是整数时会发生整数除法，必须写成 `(double)sum / n`。',
        '累加结果可能超过 `int` 范围，大数题用 `long long`。',
        '负数取模：`-3 % 2 == -1`，统计偶数用 `a[i] % 2 == 0` 没问题。',
        '求平均时注意题目要求保留几位小数，用 `%.2f` 等格式控制。'
      ]
    },
    {
      id: 'array-reverse',
      category: '一维数组',
      title: '数组逆序（首尾交换）',
      tags: ['逆序', '反转', '双指针', '交换'],
      level: 3,
      desc: '用双指针从两端向中间交换，原地完成逆序，时间 O(n)，空间 O(1)。',
      code: `for (int i = 0, j = n - 1; i < j; i++, j--) {
    int t = a[i];
    a[i] = a[j];
    a[j] = t;
}`,
      tips: [
        '循环条件是 `i < j`，写成 `i <= j` 虽然结果相同，但中间元素会自己交换一次。',
        '字符串逆序完全同理，只是 `j = strlen(s) - 1`。',
        '如果只是逆序输出，不必修改数组，直接从 `n-1` 倒着 `printf` 即可。',
        '逆序是循环移位、回文判断等题目的基础操作。'
      ]
    },
    {
      id: 'array-rotate',
      category: '一维数组',
      title: '循环移位（左移 / 右移 k 位）',
      tags: ['循环移位', '左移', '右移', '三次逆序'],
      level: 2,
      desc: '三次逆序可以在 O(n) 时间、O(1) 空间内完成循环移位，是考试中很常见的巧妙解法。',
      code: `void reverse(int a[], int l, int r) {
    while (l < r) {
        int t = a[l];
        a[l++] = a[r];
        a[r--] = t;
    }
}

// 循环左移 k 位：abcde, k=2 -> cdeab
void rotateLeft(int a[], int n, int k) {
    k %= n;                    // 防止 k >= n
    reverse(a, 0, k - 1);
    reverse(a, k, n - 1);
    reverse(a, 0, n - 1);
}

// 循环右移 k 位等价于左移 n - k 位
void rotateRight(int a[], int n, int k) {
    rotateLeft(a, n, (n - k % n) % n);
}`,
      tips: [
        '左移 k 位 = 前 k 个逆序 + 后 n-k 个逆序 + 整体逆序。',
        '先做 `k %= n`，处理 k 大于等于 n 或 n 为 0 的情况。',
        '循环右移 k 位等价于循环左移 n-k 位。',
        '如果允许额外空间，也可以用临时数组直接搬移。'
      ]
    },
    {
      id: 'array-search',
      category: '一维数组',
      title: '顺序查找与二分查找',
      tags: ['查找', '二分', '顺序查找', '有序'],
      level: 3,
      desc: '顺序查找适用于任意数组；二分查找要求数组有序，能把查找时间降到 O(log n)。',
      code: `// 顺序查找：返回下标，找不到返回 -1
int seqSearch(int a[], int n, int x) {
    for (int i = 0; i < n; i++)
        if (a[i] == x) return i;
    return -1;
}

// 二分查找：数组必须已按升序排列
int binSearch(int a[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;   // 防溢出写法
        if (a[mid] == x)     return mid;
        else if (a[mid] < x) lo = mid + 1;
        else                 hi = mid - 1;
    }
    return -1;
}`,
      tips: [
        '二分查找的前提是数组已经有序，否则结果不可靠。',
        '循环条件必须是 `lo <= hi`，不是 `<`。',
        '`mid = lo + (hi - lo) / 2` 比 `(lo + hi) / 2` 更安全。',
        '查找失败返回 -1；如果要找第一个大于 x 的位置，用插入点写法。'
      ]
    },
    {
      id: 'array-insert-delete',
      category: '一维数组',
      title: '数组插入与删除元素',
      tags: ['插入', '删除', '移动', '下标'],
      level: 3,
      desc: '插入要腾出位置，从后往前移动；删除要填补空位，从前往后移动。注意边界和元素个数。',
      code: `// 在下标 pos 处插入 x（0 <= pos <= n，数组容量要足够）
for (int i = n; i > pos; i--)
    a[i] = a[i - 1];
a[pos] = x;
n++;

// 删除下标 pos 的元素（0 <= pos < n）
for (int i = pos; i < n - 1; i++)
    a[i] = a[i + 1];
n--;`,
      tips: [
        '插入必须从后往前移动，否则前面的元素会被覆盖。',
        '删除必须从前往后移动，把后面的元素依次前移。',
        '插入、删除前先检查下标是否合法，以及数组容量是否足够。',
        '有序数组插入：先用循环或二分找到插入位置，再移动元素。'
      ]
    },
    {
      id: 'array-dedupe',
      category: '一维数组',
      title: '数组去重',
      tags: ['去重', '重复', '双指针'],
      level: 2,
      desc: '无序数组用“前面是否出现过”的判断；有序数组用双指针，可以把 O(n²) 降到 O(n)。',
      code: `// 版本 1：无序数组去重，O(n^2)，保留首次出现的顺序
int m = 0;                        // m 为去重后的长度
for (int i = 0; i < n; i++) {
    int j;
    for (j = 0; j < m; j++)
        if (a[j] == a[i]) break;
    if (j == m) a[m++] = a[i];
}
n = m;

// 版本 2：已排序数组去重，O(n)
int k = 0;
for (int i = 0; i < n; i++)
    if (i == 0 || a[i] != a[k - 1]) a[k++] = a[i];
n = k;`,
      tips: [
        '版本 1 保留每个元素第一次出现的位置，结果有序性同原数组。',
        '版本 2 利用有序特性，只需要比较相邻元素。',
        '去重后要用新的长度覆盖原来的 `n`，否则后面会访问无效元素。',
        '如果只要求“不同元素个数”，可以不真正移动元素，只计数。'
      ]
    },
    {
      id: 'array-merge',
      category: '一维数组',
      title: '合并两个有序数组',
      tags: ['合并', '有序数组', '双指针', '归并'],
      level: 3,
      desc: '三指针归并：每次取两个数组头部较小的那个，最后把剩余部分直接拷贝。这也是归并排序的核心。',
      code: `void mergeTwo(int a[], int m, int b[], int n, int c[]) {
    int i = 0, j = 0, k = 0;
    while (i < m && j < n)
        c[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
    while (i < m) c[k++] = a[i++];
    while (j < n) c[k++] = b[j++];
}`,
      tips: [
        '用 `<=` 取左边元素可以保证归并是稳定的。',
        '一个数组先遍历完后，另一个数组剩余元素直接拷到结果末尾。',
        '结果数组长度为 `m + n`，调用前要保证空间足够。',
        '如果要求原地合并到 a 中，需要从后往前比较，避免覆盖。'
      ]
    },

    /* ==================== 字符串 ==================== */
    {
      id: 'string-basic',
      category: '字符串',
      title: '手写 strlen / strcpy / strcmp / strcat',
      tags: ['strlen', 'strcpy', 'strcmp', 'strcat', '字符串函数'],
      level: 3,
      desc: 'C 语言字符串以 `\\0` 结尾，考试经常要求不调用库函数手写这四个基本操作。',
      code: `int myStrlen(const char *s) {
    int n = 0;
    while (s[n]) n++;
    return n;
}

void myStrcpy(char *dst, const char *src) {
    while ((*dst++ = *src++)) ;
}

int myStrcmp(const char *a, const char *b) {
    while (*a && *a == *b) { a++; b++; }
    return *(const unsigned char *)a - *(const unsigned char *)b;
}

void myStrcat(char *dst, const char *src) {
    while (*dst) dst++;          // 先找到 dst 的结尾
    while ((*dst++ = *src++)) ;
}`,
      tips: [
        '字符串以 `\\0` 作为结束标志，遍历、复制、连接都不能漏掉它。',
        '`strcmp(a,b)` 返回 0 表示相等，不是返回 1。',
        '`strcpy` 不会检查目标空间大小，调用前必须保证 dst 足够大。',
        '`strcat` 先移动到目标串末尾，再逐个复制源串。'
      ]
    },
    {
      id: 'string-count',
      category: '字符串',
      title: '字符分类统计',
      tags: ['统计', '字母', '数字', '空格', 'ctype'],
      level: 3,
      desc: '使用 `ctype.h` 中的函数分别统计字母、数字、空格和其他字符，是字符串题的高频送分题。',
      code: `#include <ctype.h>

int letters = 0, digits = 0, spaces = 0, others = 0;
for (int i = 0; s[i] != '\\0'; i++) {
    if (isalpha((unsigned char)s[i]))      letters++;
    else if (isdigit((unsigned char)s[i])) digits++;
    else if (isspace((unsigned char)s[i])) spaces++;
    else                                   others++;
}
printf("字母=%d 数字=%d 空格=%d 其他=%d\\n",
       letters, digits, spaces, others);`,
      tips: [
        '需要 `#include <ctype.h>`，`isalpha`、`isdigit`、`isspace` 都在里面。',
        '传入 `unsigned char` 是为了避免负数字符被当成 EOF，养成好习惯。',
        '`isspace` 包括空格、制表符、换行符等空白字符。',
        '汉字通常占多个字节，这个统计方式只适合 ASCII 字符。'
      ]
    },
    {
      id: 'string-palindrome',
      category: '字符串',
      title: '判断回文串',
      tags: ['回文', '双指针', '字符串'],
      level: 3,
      desc: '双指针从两端向中间比较，一旦发现不相等就立即返回 0。',
      code: `int isPalindrome(const char *s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j) {
        if (s[i] != s[j]) return 0;
        i++;
        j--;
    }
    return 1;                  // 空串也视为回文
}`,
      tips: [
        '空串和单字符都视为回文，循环自然处理。',
        '题目要求忽略大小写时，先统一转成小写再比较。',
        '题目要求忽略空格和标点时，先把有效字符挑出来，再判断。',
        '判断数字回文用取余反转数字，不必转成字符串。'
      ]
    },
    {
      id: 'string-reverse',
      category: '字符串',
      title: '字符串逆序',
      tags: ['逆序', '反转', '双指针'],
      level: 3,
      desc: '与数组逆序完全相同，只是下标终点是 `strlen(s) - 1`，原地交换即可。',
      code: `void reverseStr(char *s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j) {
        char t = s[i];
        s[i++] = s[j];
        s[j--] = t;
    }
}`,
      tips: [
        '不能对字符串常量做修改：`char *s = "abc"; reverseStr(s);` 是未定义行为。',
        '用 `char s[] = "abc";` 或字符数组才可修改。',
        '`strlen(s)` 只调用一次并保存，避免循环中重复计算。',
        '如果只是逆序输出，可以只循环打印，不改原串。'
      ]
    },
    {
      id: 'string-delete-char',
      category: '字符串',
      title: '删除指定字符',
      tags: ['删除', '字符', '双指针'],
      level: 3,
      desc: '用读写两个下标：读指针扫描原串，写指针只保留不等于目标字符的字符，最后补 `\\0`。',
      code: `void deleteChar(char *s, char ch) {
    int k = 0;                       // 写指针
    for (int i = 0; s[i] != '\\0'; i++)
        if (s[i] != ch)
            s[k++] = s[i];
    s[k] = '\\0';                    // 必须补结束符
}`,
      tips: [
        '最后一定不能忘记 `s[k] = \\0`，否则字符串没有结尾。',
        '这个写法会删除所有出现的目标字符，不是只删第一个。',
        '字符比较区分大小写，`A` 和 `a` 算不同字符。',
        '删除子串思路类似，但需要额外处理子串长度。'
      ]
    },
    {
      id: 'string-case',
      category: '字符串',
      title: '大小写转换',
      tags: ['大小写', '字母', 'ASCII'],
      level: 2,
      desc: '利用 ASCII 码中大小写字母相差 32 的规律，或者直接使用 `tolower`、`toupper`。',
      code: `// 手动转换
for (int i = 0; s[i] != '\\0'; i++) {
    if (s[i] >= 'A' && s[i] <= 'Z')
        s[i] = s[i] - 'A' + 'a';     // 转小写
    else if (s[i] >= 'a' && s[i] <= 'z')
        s[i] = s[i] - 'a' + 'A';     // 转大写
}

// 使用库函数（需要 #include <ctype.h>）
// s[i] = tolower((unsigned char)s[i]);
// s[i] = toupper((unsigned char)s[i]);`,
      tips: [
        '`a` 的 ASCII 码是 97，`A` 是 65，相差 32。',
        '只转换字母，数字、空格、标点保持不变。',
        '原地修改要求字符串可写，字符数组才可以。',
        '统一大小写后再比较，可以简化回文、统计类题目。'
      ]
    },
    {
      id: 'string-substr',
      category: '字符串',
      title: '子串查找（朴素匹配）',
      tags: ['子串', '查找', 'strstr', '模式匹配'],
      level: 2,
      desc: '外层枚举起点，内层逐字符比较，找到就返回起始下标。时间复杂度 O(n·m)。',
      code: `// 返回首次出现的下标，找不到返回 -1
int indexOf(const char *s, const char *t) {
    int n = (int)strlen(s);
    int m = (int)strlen(t);
    for (int i = 0; i + m <= n; i++) {
        int j = 0;
        while (j < m && s[i + j] == t[j]) j++;
        if (j == m) return i;          // 全部匹配
    }
    return -1;
}`,
      tips: [
        '循环条件是 `i + m <= n`，防止访问越界。',
        '空串是任何字符串的子串，通常返回 0。',
        '朴素匹配最坏 O(n·m)，KMP 可以做到 O(n+m)。',
        '标准库函数 `strstr` 返回指针，找不到返回 `NULL`。'
      ]
    },
    {
      id: 'string-words',
      category: '字符串',
      title: '统计单词个数',
      tags: ['单词', '计数', '状态'],
      level: 2,
      desc: '用一个 `inWord` 状态标记“当前是否在单词里”，只在从空白进入单词时计数。',
      code: `int countWords(const char *s) {
    int cnt = 0, inWord = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        if (isalpha((unsigned char)s[i])) {
            if (!inWord) {          // 从非单词进入单词
                cnt++;
                inWord = 1;
            }
        } else {
            inWord = 0;
        }
    }
    return cnt;
}`,
      tips: [
        '连续多个空格只算一次，状态变量是关键。',
        '题目如果规定数字也算单词，把条件改成 `isalnum`。',
        '标点、空格、换行都应结束当前单词。',
        '句子开头和结尾的空格不需要特殊处理。'
      ]
    },
    {
      id: 'string-freq',
      category: '字符串',
      title: '字符频率统计',
      tags: ['频率', '计数', '出现次数'],
      level: 2,
      desc: '用数组下标映射字符，统计每个字符出现的次数，再找最大值即可。',
      code: `int freq[26] = {0};             // 只统计小写字母
for (int i = 0; s[i] != '\\0'; i++)
    if (s[i] >= 'a' && s[i] <= 'z')
        freq[s[i] - 'a']++;

// 找出现次数最多的字母
int maxI = 0;
for (int i = 1; i < 26; i++)
    if (freq[i] > freq[maxI]) maxI = i;

printf("%c 出现 %d 次\\n", 'a' + maxI, freq[maxI]);`,
      tips: [
        '`int freq[26] = {0};` 的初始化不能省，否则是随机值。',
        '用 `s[i] - a` 把字母映射到 0~25 的下标。',
        '要统计所有 ASCII 字符，可以开 `int freq[256]`。',
        '频率数组也是计数排序的基础。'
      ]
    },

    /* ==================== 二维数组 ==================== */
    {
      id: 'matrix-transpose',
      category: '二维数组',
      title: '矩阵转置',
      tags: ['矩阵', '转置', '二维数组'],
      level: 3,
      desc: '方阵可以原地沿主对角线交换；非方阵需要另开一个行列互换的数组。',
      code: `// 方阵原地转置 n×n
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
        int t = a[i][j];
        a[i][j] = a[j][i];
        a[j][i] = t;
    }

// 非方阵：m 行 n 列 -> b 为 n 行 m 列
for (int i = 0; i < m; i++)
    for (int j = 0; j < n; j++)
        b[j][i] = a[i][j];`,
      tips: [
        '原地转置时内层从 `j = i + 1` 开始，只交换上三角，避免换回去。',
        '主对角线上的元素不需要动。',
        '非方阵转置后行数和列数互换，输出时注意循环范围。',
        '打印二维数组时，内层循环结束要换行。'
      ]
    },
    {
      id: 'matrix-diagonal',
      category: '二维数组',
      title: '对角线元素求和',
      tags: ['对角线', '矩阵', '求和'],
      level: 3,
      desc: '主对角线是 `a[i][i]`，副对角线是 `a[i][n-1-i]`；奇阶矩阵的中心会被重复计算。',
      code: `int sum = 0;
for (int i = 0; i < n; i++)
    sum += a[i][i] + a[i][n - 1 - i];

// 奇数阶矩阵中心被加了两次，要减掉
if (n % 2 == 1)
    sum -= a[n / 2][n / 2];

printf("两条对角线之和 = %d\\n", sum);`,
      tips: [
        '主对角线：行下标等于列下标。',
        '副对角线：行下标 + 列下标 = n - 1。',
        '只求主对角线时删掉后半部分即可。',
        '奇阶矩阵中心元素同时属于两条对角线，别重复计算。'
      ]
    },
    {
      id: 'matrix-saddle',
      category: '二维数组',
      title: '找鞍点（行最大、列最小）',
      tags: ['鞍点', '矩阵', '行最大', '列最小'],
      level: 2,
      desc: '先找每一行的最大值所在列，再检查它是不是该列的最小值。',
      code: `// 鞍点：本行最大、本列最小
int found = 0;
for (int i = 0; i < n; i++) {
    int col = 0;
    for (int j = 1; j < n; j++)
        if (a[i][j] > a[i][col]) col = j;   // 行最大所在的列

    int k;
    for (k = 0; k < n; k++)
        if (a[k][col] < a[i][col]) break;   // 该列存在更小的

    if (k == n) {
        printf("鞍点 a[%d][%d] = %d\\n", i, col, a[i][col]);
        found = 1;
    }
}
if (!found) printf("没有鞍点\\n");`,
      tips: [
        '题目通常约定每行最大值唯一；如果不唯一，需要对每个最大值位置都检查。',
        '鞍点可能不存在，所以要输出“没有鞍点”的情况。',
        '也有题目定义成“行最小、列最大”，只需把两个比较方向反过来。',
        '两层循环内再套一层列检查，复杂度 O(n³)。'
      ]
    },
    {
      id: 'matrix-multiply',
      category: '二维数组',
      title: '矩阵乘法',
      tags: ['矩阵', '乘法', '三重循环'],
      level: 2,
      desc: '结果矩阵 C 的第 i 行第 j 列，等于 A 的第 i 行与 B 的第 j 列对应元素乘积之和。',
      code: `// A: m×k，B: k×p，C: m×p
for (int i = 0; i < m; i++) {
    for (int j = 0; j < p; j++) {
        c[i][j] = 0;                 // 累加前先清零
        for (int t = 0; t < k; t++)
            c[i][j] += a[i][t] * b[t][j];
    }
}`,
      tips: [
        '矩阵乘法的前提是 A 的列数等于 B 的行数。',
        '结果矩阵 C 是 m 行 p 列。',
        '`c[i][j]` 累加前必须初始化为 0。',
        '三重循环的层次可以交换，但要注意访问顺序和缓存效率。'
      ]
    },
    {
      id: 'matrix-yanghui',
      category: '二维数组',
      title: '杨辉三角',
      tags: ['杨辉三角', '二维数组', '组合数'],
      level: 2,
      desc: '每行首尾为 1，中间元素等于上一行左上方和正上方两个元素之和。',
      code: `int a[N][N] = {0};
a[0][0] = 1;

for (int i = 1; i < n; i++) {
    a[i][0] = a[i][i] = 1;
    for (int j = 1; j < i; j++)
        a[i][j] = a[i - 1][j - 1] + a[i - 1][j];
}

// 输出前 n 行
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++)
        printf("%4d", a[i][j]);
    printf("\\n");
}`,
      tips: [
        '每行第一个和最后一个元素都是 1。',
        '中间元素等于上一行相邻两个元素之和。',
        '二维数组初始化为 0 可以简化边界处理。',
        '如果只需要一行，可以用一维数组从后往前滚动更新。'
      ]
    },
  );
})();

(function () {
  const T = window.TOPICS;

  T.push(
    /* ==================== 数学计算 ==================== */
    {
      id: 'math-prime',
      category: '数学计算',
      title: '判断素数',
      tags: ['素数', '质数', '试除法', 'sqrt'],
      level: 3,
      desc: '从 2 试到 √n，只要能整除就不是素数。这是最常考的数学算法之一。',
      code: `int isPrime(int n) {
    if (n < 2) return 0;               // 0、1 和负数都不是素数
    for (int i = 2; i * i <= n; i++)   // 只需试到 sqrt(n)
        if (n % i == 0) return 0;
    return 1;
}

// 输出 100 以内所有素数
for (int i = 2; i <= 100; i++)
    if (isPrime(i)) printf("%d ", i);`,
      tips: [
        '0 和 1 不是素数，2 是最小的素数，也是唯一的偶素数。',
        '循环条件用 `i * i <= n`，不要用 `i <= n / 2`，效率差很多。',
        '如果不写成 `i * i`，也可以写成 `i <= sqrt(n)`，需要 `#include <math.h>`。',
        '判断大量素数时用筛法，不要对每个数都试除。'
      ]
    },
    {
      id: 'math-sieve',
      category: '数学计算',
      title: '埃氏筛求素数表',
      tags: ['筛法', '素数表', '埃拉托色尼'],
      level: 2,
      desc: '从 2 开始，把每个素数的倍数全部标记为合数，剩下的就是素数。适合求 1~N 内所有素数。',
      code: `// 求 2 ~ n 的所有素数
int isComp[N + 1] = {0};          // 0 表示素数候选
for (int i = 2; i * i <= n; i++)
    if (!isComp[i])
        for (int j = i * i; j <= n; j += i)
            isComp[j] = 1;         // i 的倍数一定是合数

for (int i = 2; i <= n; i++)
    if (!isComp[i]) printf("%d ", i);`,
      tips: [
        '内层从 `i * i` 开始即可，比 i 小的倍数已经被更小的素数筛过了。',
        '数组大小要开到 `N + 1`，下标从 0 到 N。',
        '时间复杂度 O(n log log n)，空间 O(n)。',
        'n 很大（如 10^7）时数组不能开在函数栈上，要开成全局数组或动态分配。'
      ]
    },
    {
      id: 'math-gcd',
      category: '数学计算',
      title: '最大公约数与最小公倍数',
      tags: ['gcd', 'lcm', '辗转相除', '约数'],
      level: 3,
      desc: '辗转相除法求最大公约数；最小公倍数等于两数之积除以最大公约数，注意先除后乘防溢出。',
      code: `int gcd(int a, int b) {            // 辗转相除法
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    while (b) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}

// 最小公倍数：先除后乘，防止溢出
long long lcm(int a, int b) {
    return (long long)a / gcd(a, b) * b;
}`,
      tips: [
        '递归写法：`return b == 0 ? a : gcd(b, a % b);`。',
        '`gcd(a, 0) = a`，所以 0 和任意数的最大公约数是该数本身。',
        '最小公倍数不要写成 `a * b / gcd`，大数时会先溢出。',
        '求多个数的 gcd/lcm 时，从前往后两两迭代即可。'
      ]
    },
    {
      id: 'math-fib',
      category: '数学计算',
      title: '斐波那契数列',
      tags: ['斐波那契', '递推', '循环'],
      level: 3,
      desc: '用两个变量滚动递推，时间 O(n)、空间 O(1)，比递归高效得多。',
      code: `long long f1 = 0, f2 = 1;       // 0, 1, 1, 2, 3, 5, ...
for (int i = 0; i < n; i++) {
    printf("%lld ", f1);
    long long next = f1 + f2;
    f1 = f2;
    f2 = next;
}`,
      tips: [
        '从 0 开始还是从 1 开始，要看题目对第一项的定义。',
        '第 47 项左右就会超过 `int`，用 `long long`。',
        '递归版 `fib(n-1)+fib(n-2)` 有大量重复计算，n 稍大就超时。',
        '要求第 n 项很大时，可以用矩阵快速幂，O(log n)。'
      ]
    },
    {
      id: 'math-factorial',
      category: '数学计算',
      title: '阶乘与阶乘和',
      tags: ['阶乘', 'factorial', '累乘', '累加'],
      level: 3,
      desc: '在同一个循环里同时维护当前阶乘和累计和，注意数据类型的溢出范围。',
      code: `long long fact = 1, sum = 0;
for (int i = 1; i <= n; i++) {
    fact *= i;       // i!
    sum += fact;     // 1! + 2! + ... + n!
}
printf("n! = %lld\\n", fact);
printf("sum = %lld\\n", sum);`,
      tips: [
        '0! 定义为 1，循环从 1 开始也能得到正确结果。',
        '`int` 在 13! 左右就溢出，题目一般要求 `long long`。',
        '更大的阶乘需要高精度（数组模拟），属于进阶题。',
        '阶乘和可以边算阶乘边累加，不需要先存每一项。'
      ]
    },
    {
      id: 'math-narcissistic',
      category: '数学计算',
      title: '水仙花数',
      tags: ['水仙花', '自幂数', '位数'],
      level: 3,
      desc: '三位数中，各位数字的立方和等于它本身的数。核心是拆出百位、十位、个位。',
      code: `for (int n = 100; n <= 999; n++) {
    int a = n / 100;          // 百位
    int b = n / 10 % 10;      // 十位
    int c = n % 10;           // 个位
    if (a*a*a + b*b*b + c*c*c == n)
        printf("%d ", n);
}`,
      tips: [
        '水仙花数专指三位数，例如 153、370、371、407。',
        '四位数的类似概念叫“四叶玫瑰数”，是各数字四次方之和。',
        '通用自幂数：先求位数 d，再判断各位 d 次方之和是否等于自身。',
        '拆位模板：`n / 10^k % 10`，或者循环 `n % 10; n /= 10`。'
      ]
    },
    {
      id: 'math-perfect',
      category: '数学计算',
      title: '完数',
      tags: ['完数', '因子', '约数'],
      level: 2,
      desc: '一个数所有真因子（不包括自身）之和等于它本身，就叫完数，例如 6、28、496。',
      code: `for (int n = 2; n <= 1000; n++) {
    int sum = 0;
    for (int i = 1; i <= n / 2; i++)
        if (n % i == 0) sum += i;
    if (sum == n) printf("%d ", n);
}`,
      tips: [
        '真因子不包含自身，所以循环到 `n / 2` 即可。',
        '1 不是完数，因为它的真因子和为 0。',
        '优化写法可以循环到 `sqrt(n)`，成对累加因子。',
        '1000 以内的完数是 6、28、496。'
      ]
    },
    {
      id: 'math-palnum',
      category: '数学计算',
      title: '回文数与数字拆分',
      tags: ['回文数', '数字反转', '拆位', '各位和'],
      level: 3,
      desc: '把数字反转后与原数比较；数字拆分则是反复取最后一位，是很多数字题的基础。',
      code: `int isPalindromeNum(int n) {
    if (n < 0) return 0;        // 负数一般不算回文
    int t = n, r = 0;
    while (t) {
        r = r * 10 + t % 10;    // 反转
        t /= 10;
    }
    return r == n;
}

// 各位数字之和
int digitSum(int n) {
    int sum = 0;
    while (n) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}`,
      tips: [
        '`n % 10` 取最后一位，`n /= 10` 去掉最后一位，是所有拆位题的固定套路。',
        '反转后的数可能超出 `int` 范围，大数题要用 `long long` 或字符串。',
        '负数的反转和回文定义要看题目，通常先取绝对值或直接排除。',
        '统计位数：循环 `while (n) { cnt++; n /= 10; }`。'
      ]
    },
    {
      id: 'math-base',
      category: '数学计算',
      title: '进制转换',
      tags: ['进制', '二进制', '十六进制', '取余'],
      level: 2,
      desc: '不断取余得到低位，倒序输出就是目标进制。适用于 2~16 进制。',
      code: `void toBase(int n, int base) {
    char buf[64];
    int k = 0;
    if (n == 0) { putchar('0'); return; }

    while (n) {
        int r = n % base;
        buf[k++] = (r < 10) ? '0' + r : 'A' + r - 10;
        n /= base;
    }
    while (k) putchar(buf[--k]);   // 逆序输出
}`,
      tips: [
        '先得到的余数是低位，所以最后要逆序输出。',
        '大于 10 的余数用字母 A~F 表示，注意字符映射。',
        '负数要先单独输出负号，再对绝对值转换。',
        '其他进制转十进制：`value = value * base + digit`。'
      ]
    },
    {
      id: 'math-leap',
      category: '数学计算',
      title: '闰年判断',
      tags: ['闰年', '日期', '二月'],
      level: 2,
      desc: '四年一闰，百年不闰，四百年再闰。日期类题目几乎都会用到。',
      code: `int isLeap(int y) {
    return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
}

// 使用
if (isLeap(2024))
    printf("%d 是闰年，2 月有 29 天\\n", 2024);`,
      tips: [
        '能被 4 整除但不能被 100 整除，或者能被 400 整除。',
        '闰年 2 月 29 天，平年 2 月 28 天。',
        '日期计算题先判断闰年，再确定每个月的天数。',
        '注意运算符优先级：`&&` 高于 `||`，但建议加括号。'
      ]
    },
    {
      id: 'math-bisection',
      category: '数学计算',
      title: '二分法求方程根',
      tags: ['二分法', '方程根', '数值计算'],
      level: 2,
      desc: '已知区间两端异号，不断取中点缩小区间，直到精度满足要求。',
      code: `double f(double x) {
    return x * x * x - x - 1;
}

// 已知 [a, b] 内有根，且 f(a) * f(b) <= 0
while (b - a > 1e-6) {
    double m = (a + b) / 2;
    if (f(a) * f(m) <= 0) b = m;
    else                  a = m;
}
printf("%.6f\\n", (a + b) / 2);`,
      tips: [
        '使用前提：函数在区间内连续，且两端函数值异号。',
        '精度 `1e-6` 对应输出一般保留 6 位小数。',
        '每次区间减半，迭代次数约为 log2((b-a)/精度)。',
        '判断浮点数是否为 0 用 `fabs(x) < 1e-6`，不要直接用 `== 0`。'
      ]
    },
    {
      id: 'math-series',
      category: '数学计算',
      title: '级数求和（π/4 型）',
      tags: ['级数', '求和', 'pi', '交错'],
      level: 2,
      desc: '用交错级数逼近 π/4，重点掌握符号交替和浮点除法。',
      code: `// π/4 = 1 - 1/3 + 1/5 - 1/7 + ...
double sum = 0;
int sign = 1;
for (int i = 1; i <= 1000000; i += 2) {
    sum += sign * 1.0 / i;
    sign = -sign;
}
printf("pi ≈ %.6f\\n", sum * 4);`,
      tips: [
        '必须写 `1.0 / i`，写成 `1 / i` 会得到整数 0。',
        '用 `sign` 在 +1 和 -1 之间切换，实现正负交替。',
        '这类级数收敛较慢，项数越多精度越高。',
        '类似的还有 e、ln2 等泰勒级数展开题。'
      ]
    },

    /* ==================== 排序算法 ==================== */
    {
      id: 'sort-bubble',
      category: '排序算法',
      title: '冒泡排序',
      tags: ['冒泡', 'bubble', '交换', '稳定'],
      level: 3,
      desc: '相邻元素两两比较，大的往后冒。带 `swapped` 标志时，已有序可以提前结束。',
      code: `void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {        // 升序
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;              // 已有序，提前结束
    }
}`,
      tips: [
        '稳定排序：相等元素不交换。',
        '最坏和平均 O(n²)，带标志的最好情况 O(n)。',
        '内层循环 `n - 1 - i`，因为后面 i 个已经排好。',
        '降序排序只需把 `>` 改成 `<`。'
      ]
    },
    {
      id: 'sort-selection',
      category: '排序算法',
      title: '简单选择排序',
      tags: ['选择排序', 'selection', '最小值', '交换'],
      level: 3,
      desc: '每轮从未排序区间里选出最小值，和区间第一个元素交换。交换次数最多 n-1 次。',
      code: `void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int k = i;                        // 最小元素下标
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[k]) k = j;
        if (k != i) {
            int t = a[i];
            a[i] = a[k];
            a[k] = t;
        }
    }
}`,
      tips: [
        '不稳定：远距离交换可能改变相等元素的相对顺序。',
        '无论数据是否有序，比较次数都是 n(n-1)/2，O(n²)。',
        '交换次数最多 n-1 次，适合交换成本高的场景。',
        '需要稳定时，把交换改成“整体后移”，代价是移动次数增加。'
      ]
    },
    {
      id: 'sort-insertion',
      category: '排序算法',
      title: '直接插入排序',
      tags: ['插入排序', 'insertion', '稳定', '有序'],
      level: 3,
      desc: '把第 i 个元素插入前面已经有序的部分，像整理扑克牌。数据越接近有序越快。',
      code: `void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {   // 比 key 大的后移
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}`,
      tips: [
        '稳定排序：条件用 `>` 而不是 `>=`。',
        '最好 O(n)（已有序），最坏和平均 O(n²)。',
        '数据量小或基本有序时，实际速度常常优于快排。',
        '插入排序是希尔排序的基础。'
      ]
    },
    {
      id: 'sort-shell',
      category: '排序算法',
      title: '希尔排序',
      tags: ['希尔', 'shell', '增量', '分组'],
      level: 2,
      desc: '按增量 gap 分组做插入排序，逐步缩小 gap，最后 gap=1 时整体基本有序。',
      code: `void shellSort(int a[], int n) {
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int key = a[i];
            int j = i - gap;
            while (j >= 0 && a[j] > key) {
                a[j + gap] = a[j];
                j -= gap;
            }
            a[j + gap] = key;
        }
    }
}`,
      tips: [
        '不稳定排序，因为相同元素可能被分到不同组。',
        '时间复杂度与增量序列有关，常见说法约为 O(n^1.3)。',
        '最后一轮 gap=1，就是普通插入排序。',
        '增量序列也可以取 `gap = gap / 3 + 1` 等。'
      ]
    },
    {
      id: 'sort-quick',
      category: '排序算法',
      title: '快速排序',
      tags: ['快排', 'quick', '分治', '枢轴'],
      level: 3,
      desc: '选一个枢轴，把比它小的放左边、大的放右边，再递归处理左右两段。',
      code: `void quickSort(int a[], int l, int r) {
    if (l >= r) return;
    int pivot = a[l];
    int i = l, j = r;
    while (i < j) {
        while (i < j && a[j] >= pivot) j--;
        if (i < j) a[i++] = a[j];
        while (i < j && a[i] <= pivot) i++;
        if (i < j) a[j--] = a[i];
    }
    a[i] = pivot;              // 枢轴归位
    quickSort(a, l, i - 1);
    quickSort(a, i + 1, r);
}`,
      tips: [
        '不稳定排序；平均 O(n log n)，最坏 O(n²)。',
        '数据已经有序且取首元素为枢轴时，会退化成最坏情况。',
        '内层 while 必须带 `i < j`，否则可能越界。',
        '工程中常用随机枢轴或三数取中，避免最坏情况。'
      ]
    },
    {
      id: 'sort-merge',
      category: '排序算法',
      title: '归并排序',
      tags: ['归并', 'merge', '分治', '稳定'],
      level: 3,
      desc: '把数组分成两半分别排序，再合并两个有序序列。时间稳定在 O(n log n)。',
      code: `void mergeSort(int a[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);

    int *t = (int *)malloc(sizeof(int) * (r - l + 1));
    int i = l, j = m + 1, k = 0;
    while (i <= m && j <= r)
        t[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) t[k++] = a[i++];
    while (j <= r) t[k++] = a[j++];

    for (i = l, k = 0; i <= r; i++, k++)
        a[i] = t[k];
    free(t);
}`,
      tips: [
        '稳定排序：合并时用 `<=` 优先取左边。',
        '最好、最坏、平均都是 O(n log n)，但需要 O(n) 额外空间。',
        '`m = l + (r - l) / 2` 可以避免 l+r 溢出。',
        '归并排序也适合链表排序和外部排序。'
      ]
    },
    {
      id: 'sort-heap',
      category: '排序算法',
      title: '堆排序',
      tags: ['堆', 'heap', '大根堆', '完全二叉树'],
      level: 2,
      desc: '先建大根堆，再不断把堆顶（最大值）换到末尾，并重新调整堆。',
      code: `void siftDown(int a[], int i, int n) {
    int x = a[i];
    while (2 * i + 1 < n) {
        int c = 2 * i + 1;
        if (c + 1 < n && a[c + 1] > a[c]) c++;  // 选较大孩子
        if (a[c] <= x) break;
        a[i] = a[c];
        i = c;
    }
    a[i] = x;
}

void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--)
        siftDown(a, i, n);              // 建大根堆

    for (int i = n - 1; i > 0; i--) {
        int t = a[0]; a[0] = a[i]; a[i] = t;
        siftDown(a, 0, i);              // 恢复堆
    }
}`,
      tips: [
        '升序排序用大根堆，降序排序用小根堆。',
        '建堆从 `n / 2 - 1` 开始，叶子结点不需要调整。',
        '不稳定排序，时间 O(n log n)，额外空间 O(1)。',
        '求前 k 小/大时，堆结构也非常有用。'
      ]
    },
    {
      id: 'sort-counting',
      category: '排序算法',
      title: '计数排序',
      tags: ['计数排序', 'counting', '值域', '非比较'],
      level: 2,
      desc: '不开比较，直接统计每个值出现的次数，再按值从小到大输出。适合值域很小的整数。',
      code: `// 要求 0 <= a[i] <= maxVal
void countingSort(int a[], int n, int maxVal) {
    int *cnt = (int *)calloc(maxVal + 1, sizeof(int));
    for (int i = 0; i < n; i++)
        cnt[a[i]]++;

    int k = 0;
    for (int v = 0; v <= maxVal; v++)
        while (cnt[v]--) a[k++] = v;

    free(cnt);
}`,
      tips: [
        '非比较排序，时间复杂度 O(n + k)，k 是值域大小。',
        '只适合小范围的非负整数；值域过大时空间浪费严重。',
        '上面的简版不保留原顺序；标准稳定版需要做前缀和。',
        '计数排序的思想也常用于字符频率统计。'
      ]
    },
    {
      id: 'sort-qsort',
      category: '排序算法',
      title: 'qsort 通用排序',
      tags: ['qsort', '标准库', '比较函数', '通用'],
      level: 2,
      desc: 'C 标准库的通用排序函数，可以排任意类型，核心是写对比较函数。',
      code: `#include <stdlib.h>
#include <string.h>

int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);     // 不要写 x - y，防止溢出
}

int cmpStr(const void *a, const void *b) {
    return strcmp(*(const char **)a, *(const char **)b);
}

// 调用示例
qsort(arr, n, sizeof(int), cmpInt);
qsort(strs, n, sizeof(char *), cmpStr);`,
      tips: [
        '比较函数参数是 `const void *`，内部要先强制转换。',
        '返回值小于 0 表示 a 在前，大于 0 表示 b 在前，0 表示相等。',
        '`return x - y` 在极端值下可能溢出，用 `(x > y) - (x < y)` 更安全。',
        '`qsort` 不保证稳定；需要稳定时用归并排序。'
      ]
    },
    {
      id: 'sort-strings',
      category: '排序算法',
      title: '字符串排序',
      tags: ['字符串排序', 'strcmp', 'strcpy', '指针数组'],
      level: 3,
      desc: '二维字符数组要用 `strcpy` 交换；指针数组只交换指针。比较统一用 `strcmp`。',
      code: `#define MAXLEN 64

// 二维字符数组：必须用 strcpy 交换
void sortStrings(char str[][MAXLEN], int n) {
    char temp[MAXLEN];
    for (int i = 0; i < n - 1; i++) {
        int k = i;
        for (int j = i + 1; j < n; j++)
            if (strcmp(str[j], str[k]) < 0) k = j;
        if (k != i) {
            strcpy(temp, str[i]);
            strcpy(str[i], str[k]);
            strcpy(str[k], temp);
        }
    }
}

// 指针数组：只交换指针，效率更高
void sortStringPtrs(char *p[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int k = i;
        for (int j = i + 1; j < n; j++)
            if (strcmp(p[j], p[k]) < 0) k = j;
        if (k != i) {
            char *t = p[i];
            p[i] = p[k];
            p[k] = t;
        }
    }
}`,
      tips: [
        '`temp` 的大小必须不小于最长字符串长度加 1。',
        '二维数组不能整体赋值，必须用 `strcpy` 或循环复制。',
        '指针数组排序只改变指针指向，原字符串内容不变。',
        '`strcmp` 区分大小写，需要忽略大小写时先统一转换。'
      ]
    },
    {
      id: 'sort-struct',
      category: '排序算法',
      title: '结构体多关键字排序',
      tags: ['结构体', '多关键字', '排序', '稳定'],
      level: 3,
      desc: '先按主关键字比较，相等再按次关键字比较。结构体可以直接整体赋值。',
      code: `typedef struct {
    char name[20];
    int score;
} Student;

// 按分数升序；分数相同按姓名升序
void sortStudents(Student s[], int n) {
    for (int i = 1; i < n; i++) {
        Student key = s[i];
        int j = i - 1;
        while (j >= 0 &&
               (s[j].score > key.score ||
                (s[j].score == key.score &&
                 strcmp(s[j].name, key.name) > 0))) {
            s[j + 1] = s[j];      // 结构体可以整体赋值
            j--;
        }
        s[j + 1] = key;
    }
}`,
      tips: [
        '结构体是值类型，可以直接用 `=` 赋值，不需要逐个成员复制。',
        '多关键字：主关键字相等时才比较次关键字。',
        '插入排序在这里天然稳定；用 qsort 时要在比较函数里写完整规则。',
        '如果按分数降序、姓名升序，注意两个关键字的比较方向可以不同。'
      ]
    },
    {
      id: 'sort-topk',
      category: '排序算法',
      title: '第 k 小与前 k 小',
      tags: ['第k小', 'topk', '快速选择', '堆'],
      level: 2,
      desc: '第 k 小用快速选择平均 O(n)；前 k 小用大小为 k 的大根堆，O(n log k)。',
      code: `/* 快速选择：求第 k 小，k 从 1 开始，平均 O(n) */
int kthSmallest(int a[], int l, int r, int k) {
    if (l == r) return a[l];
    int pivot = a[l], i = l, j = r;
    while (i < j) {
        while (i < j && a[j] >= pivot) j--;
        if (i < j) a[i++] = a[j];
        while (i < j && a[i] <= pivot) i++;
        if (i < j) a[j--] = a[i];
    }
    a[i] = pivot;

    int rank = i - l + 1;              // pivot 是本段第 rank 小
    if (k == rank) return pivot;
    if (k < rank)  return kthSmallest(a, l, i - 1, k);
    return kthSmallest(a, i + 1, r, k - rank);
}

/* 前 k 小：维护大小为 k 的大根堆，O(n log k) */
void siftDownMax(int h[], int i, int n) {
    int x = h[i];
    while (2 * i + 1 < n) {
        int c = 2 * i + 1;
        if (c + 1 < n && h[c + 1] > h[c]) c++;
        if (h[c] <= x) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = x;
}

void topKSmallest(int a[], int n, int k) {
    if (k <= 0 || k > n) return;
    for (int i = k / 2 - 1; i >= 0; i--)
        siftDownMax(a, i, k);

    for (int i = k; i < n; i++) {
        if (a[i] < a[0]) {
            a[0] = a[i];
            siftDownMax(a, 0, k);
        }
    }
    // 此时 a[0..k-1] 是前 k 小（无序）
}`,
      tips: [
        '快速选择只递归处理包含第 k 小的一侧，平均 O(n)，最坏 O(n²)。',
        '前 k 小要用大根堆：堆顶是当前 k 个里最大的，方便淘汰。',
        '前 k 大则用小根堆，思路对称。',
        'k 很小时，也可以只做 k 轮选择排序，O(kn)。'
      ]
    },
  );
})();

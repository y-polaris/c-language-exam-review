(function () {
  const T = window.TOPICS;

  T.push(
    /* ==================== 指针与函数 ==================== */
    {
      id: 'ptr-swap',
      category: '指针与函数',
      title: '指针交换两个数',
      tags: ['指针', 'swap', '交换', '函数参数'],
      level: 3,
      desc: 'C 语言函数参数是值传递，想修改调用方的变量，必须传地址。',
      code: `void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

// 调用
int x = 3, y = 5;
swap(&x, &y);       // 现在 x=5, y=3`,
      tips: [
        '定义用 `int *a`，调用用 `swap(&x, &y)`，两者缺一不可。',
        '写成 `swap(x, y)` 是值传递，函数内交换不会影响外面。',
        '交换前可以检查指针是否为 `NULL`，提高健壮性。',
        '数组元素交换可以直接传地址：`swap(&a[i], &a[j])`。'
      ]
    },
    {
      id: 'ptr-max',
      category: '指针与函数',
      title: '返回最大值指针',
      tags: ['指针', '最大值', '返回指针'],
      level: 2,
      desc: '函数返回数组中的最大值所在地址，调用方通过指针访问或修改该元素。',
      code: `int *maxPtr(int a[], int n) {
    int *p = &a[0];
    for (int i = 1; i < n; i++)
        if (a[i] > *p) p = &a[i];
    return p;
}

// 使用
int *p = maxPtr(a, n);
printf("max = %d\\n", *p);
*p = 0;      // 可以直接修改原数组中的最大值`,
      tips: [
        '返回的是数组元素地址，数组生命周期必须长于指针的使用。',
        '不要返回函数内部局部数组的地址，函数结束后它会被销毁。',
        '数组作函数参数会退化为指针，函数内 `sizeof(a)` 得到的是指针大小。',
        '调用前确保 `n > 0`，否则 `a[0]` 不合法。'
      ]
    },
    {
      id: 'ptr-malloc',
      category: '指针与函数',
      title: '动态内存分配',
      tags: ['malloc', 'free', '动态数组', '堆'],
      level: 2,
      desc: '在堆上按运行时的 n 分配数组空间，使用完必须 `free`，避免内存泄漏。',
      code: `#include <stdlib.h>

int n;
printf("n = ");
scanf("%d", &n);

int *a = (int *)malloc(n * sizeof(int));
if (a == NULL) {
    printf("内存分配失败\\n");
    return 1;
}

for (int i = 0; i < n; i++)
    scanf("%d", &a[i]);

free(a);
a = NULL;`,
      tips: [
        '分配大小写成 `n * sizeof(int)`，不能只写 `n`。',
        '`malloc` 返回 `void *`，在 C 中虽然可以隐式转换，但显式转换更清晰。',
        '分配后必须检查是否为 `NULL`。',
        '`free` 只能释放一次，释放后把指针置为 `NULL` 防止悬空指针。'
      ]
    },
    {
      id: 'func-multi',
      category: '指针与函数',
      title: '函数通过指针返回多个结果',
      tags: ['函数', '多返回值', '输出参数', '指针'],
      level: 2,
      desc: 'C 函数只能返回一个值，可以用指针参数带回最大值、最小值、平均值等多个结果。',
      code: `void getStats(int a[], int n,
              int *max, int *min, double *avg) {
    int sum = a[0];
    *max = *min = a[0];

    for (int i = 1; i < n; i++) {
        sum += a[i];
        if (a[i] > *max) *max = a[i];
        if (a[i] < *min) *min = a[i];
    }
    *avg = (double)sum / n;
}

// 调用
int max, min;
double avg;
getStats(a, n, &max, &min, &avg);`,
      tips: [
        '指针参数相当于“输出参数”，函数内通过 `*p` 写入结果。',
        '调用时传变量的地址，例如 `&max`。',
        '调用前保证 `n > 0`，并且指针参数不为 `NULL`。',
        '这种写法常用于统计、查找、日期计算等多结果题目。'
      ]
    },

    /* ==================== 链表 ==================== */
    {
      id: 'list-create',
      category: '链表',
      title: '链表创建与遍历',
      tags: ['链表', '结点', '遍历', 'malloc'],
      level: 2,
      desc: '链表由结点通过指针连接而成。创建时要给每个结点分配内存，遍历时不要改变头指针。',
      code: `#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *createNode(int x) {
    Node *p = (Node *)malloc(sizeof(Node));
    if (!p) return NULL;
    p->data = x;
    p->next = NULL;
    return p;
}

void traverse(Node *head) {
    for (Node *p = head; p != NULL; p = p->next)
        printf("%d ", p->data);
}

// 由数组尾插建表
Node *buildList(int a[], int n) {
    Node *head = NULL, *tail = NULL;
    for (int i = 0; i < n; i++) {
        Node *p = createNode(a[i]);
        if (!head) {
            head = tail = p;
        } else {
            tail->next = p;
            tail = p;
        }
    }
    return head;
}`,
      tips: [
        '`typedef struct Node {...} Node;` 让后面可以少写 struct。',
        '每个结点都要 `malloc`，并检查返回值。',
        '遍历用临时指针 `p`，不要直接移动 `head`，否则会丢失链表头。',
        '尾插建表维护 `tail`，可以避免每次都从头找尾。'
      ]
    },
    {
      id: 'list-insert',
      category: '链表',
      title: '头插与尾插',
      tags: ['链表', '头插', '尾插', '插入'],
      level: 2,
      desc: '头插适合逆序建表，尾插保持原顺序。注意指针修改的顺序，避免断链。',
      code: `// 头插：新结点成为新的头
Node *insertHead(Node *head, int x) {
    Node *p = createNode(x);
    p->next = head;
    return p;
}

// 尾插：新结点接到最后
Node *insertTail(Node *head, int x) {
    Node *p = createNode(x);
    if (head == NULL) return p;

    Node *tail = head;
    while (tail->next) tail = tail->next;
    tail->next = p;
    return head;
}`,
      tips: [
        '头插必须先把 `p->next` 指向原头，再返回新头。',
        '尾插要单独处理空链表的情况。',
        '返回新的头指针，否则调用方拿不到更新后的链表。',
        '频繁尾插时维护尾指针，可以把尾插降到 O(1)。'
      ]
    },
    {
      id: 'list-delete',
      category: '链表',
      title: '删除链表结点',
      tags: ['链表', '删除', '哨兵', 'free'],
      level: 2,
      desc: '用哨兵结点统一处理“删除头结点”和“删除中间结点”的情况。',
      code: `Node *deleteValue(Node *head, int x) {
    Node dummy;                 // 哨兵结点
    dummy.next = head;
    Node *p = &dummy;

    while (p->next && p->next->data != x)
        p = p->next;

    if (p->next) {
        Node *q = p->next;
        p->next = q->next;      // 跨过被删除结点
        free(q);
    }
    return dummy.next;
}

// 删除所有值为 x 的结点
Node *deleteAll(Node *head, int x) {
    Node dummy;
    dummy.next = head;
    Node *p = &dummy;
    while (p->next) {
        if (p->next->data == x) {
            Node *q = p->next;
            p->next = q->next;
            free(q);
        } else {
            p = p->next;
        }
    }
    return dummy.next;
}`,
      tips: [
        '删除前要先保存目标结点的 `next`，否则会断链。',
        '哨兵结点不存有效数据，可以统一头结点和普通结点的处理。',
        '`free(q)` 之后不要再访问 `q->data` 或 `q->next`。',
        '删除第一个匹配值和删除所有匹配值的逻辑不同，注意题目要求。'
      ]
    },
    {
      id: 'list-reverse',
      category: '链表',
      title: '链表逆置',
      tags: ['链表', '逆置', '反转', '指针'],
      level: 2,
      desc: '用 prev、cur、next 三个指针逐个改变方向，是链表题最经典的模板。',
      code: `Node *reverseList(Node *head) {
    Node *prev = NULL;
    Node *cur = head;

    while (cur) {
        Node *next = cur->next;   // 先保存下一个
        cur->next = prev;         // 当前结点指向前一个
        prev = cur;               // prev 后移
        cur = next;               // cur 后移
    }
    return prev;                  // prev 是新的头
}`,
      tips: [
        '必须先用 `next` 保存 `cur->next`，否则改变方向后会丢失后续链表。',
        '循环结束时 `cur == NULL`，`prev` 指向原链表最后一个结点，即新头。',
        '链表逆置是很多题的基础，例如回文链表、区间反转。',
        '递归写法也可以，但要注意递归深度。'
      ]
    },
    {
      id: 'list-fastslow',
      category: '链表',
      title: '快慢指针三件套',
      tags: ['快慢指针', '中间结点', '倒数第k', '环'],
      level: 2,
      desc: '快指针一次走两步，慢指针一次走一步，可以求中间结点、倒数第 k 个、判断是否有环。',
      code: `// 中间结点（偶数个时返回第二个中间结点）
Node *middle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

// 倒数第 k 个结点
Node *kthFromEnd(Node *head, int k) {
    Node *slow = head, *fast = head;
    for (int i = 0; i < k; i++) {
        if (!fast) return NULL;
        fast = fast->next;
    }
    while (fast) {
        slow = slow->next;
        fast = fast->next;
    }
    return slow;
}

// 判断链表是否有环
int hasCycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return 1;
    }
    return 0;
}`,
      tips: [
        '快指针的循环条件要写 `fast && fast->next`，防止空指针解引用。',
        '中间结点题如果要求“偶数个返回第一个”，循环条件要相应调整。',
        '倒数第 k 个：先让快指针走 k 步，再同时走。',
        '判断环时快慢指针相遇即有环；求环入口还需要数学推导。'
      ]
    },
    {
      id: 'list-merge',
      category: '链表',
      title: '合并两个有序链表',
      tags: ['链表', '合并', '有序', '归并'],
      level: 2,
      desc: '用哨兵结点作为结果链表的头，每次把较小的结点接到结果尾部，最后接上剩余部分。',
      code: `Node *mergeList(Node *a, Node *b) {
    Node dummy;
    dummy.next = NULL;
    Node *p = &dummy;

    while (a && b) {
        if (a->data <= b->data) {
            p->next = a;
            a = a->next;
        } else {
            p->next = b;
            b = b->next;
        }
        p = p->next;
    }
    p->next = a ? a : b;      // 接上剩余部分
    return dummy.next;
}`,
      tips: [
        '哨兵结点可以避免单独处理结果链表的第一个结点。',
        '用 `<=` 可以保持稳定：相等时优先取第一个链表的结点。',
        '剩余部分是一整条链，直接接到末尾即可，不需要逐个复制。',
        '合并后原来的两条链表会被改变，如果不允许修改要深拷贝。'
      ]
    },

    /* ==================== 栈与队列 ==================== */
    {
      id: 'stack-seq',
      category: '栈与队列',
      title: '顺序栈',
      tags: ['栈', 'stack', 'LIFO', '入栈', '出栈'],
      level: 2,
      desc: '栈是后进先出（LIFO）结构。顺序栈用数组存储，`top` 指向栈顶元素。',
      code: `#define MAXS 100

typedef struct {
    int data[MAXS];
    int top;
} SqStack;

void initStack(SqStack *s) {
    s->top = -1;               // 空栈
}

int isEmpty(SqStack *s) {
    return s->top == -1;
}

int isFull(SqStack *s) {
    return s->top == MAXS - 1;
}

int push(SqStack *s, int x) {
    if (isFull(s)) return 0;
    s->data[++s->top] = x;
    return 1;
}

int pop(SqStack *s, int *x) {
    if (isEmpty(s)) return 0;
    *x = s->data[s->top--];
    return 1;
}

int peek(SqStack *s, int *x) {
    if (isEmpty(s)) return 0;
    *x = s->data[s->top];
    return 1;
}`,
      tips: [
        '`top = -1` 表示空栈；入栈先 `++top`，出栈先取值再 `top--`。',
        '入栈前判满，出栈前判空，这是考试常见的扣分点。',
        '栈顶指针也可以初始化为 0 并指向下一个空位，写法不同但逻辑一致。',
        '栈的典型应用：括号匹配、表达式求值、进制转换、函数调用。'
      ]
    },
    {
      id: 'stack-bracket',
      category: '栈与队列',
      title: '括号匹配',
      tags: ['栈', '括号匹配', '匹配'],
      level: 2,
      desc: '遇到左括号入栈，遇到右括号检查栈顶是否匹配，最后栈为空才算合法。',
      code: `int check(char *s) {
    char st[256];
    int top = -1;

    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            st[++top] = c;                     // 左括号入栈
        } else if (c == ')' || c == ']' || c == '}') {
            if (top < 0) return 0;             // 右括号多余
            char t = st[top--];                // 弹出栈顶
            if ((c == ')' && t != '(') ||
                (c == ']' && t != '[') ||
                (c == '}' && t != '{')) return 0;
        }
    }
    return top == -1;                          // 左括号必须全部匹配完
}`,
      tips: [
        '遇到右括号时栈空，说明右括号多余。',
        '最后栈必须为空，否则说明还有左括号没匹配。',
        '只处理括号字符，其他字符直接忽略。',
        '如果输入很长，栈数组要开得足够大，或者用动态栈。'
      ]
    },
    {
      id: 'queue-circular',
      category: '栈与队列',
      title: '循环队列',
      tags: ['队列', 'queue', 'FIFO', '循环队列'],
      level: 2,
      desc: '队列是先进先出（FIFO）结构。循环队列用取模运算复用数组空间。',
      code: `#define MAXQ 100

typedef struct {
    int data[MAXQ];
    int front, rear;
} SqQueue;

void initQueue(SqQueue *q) {
    q->front = q->rear = 0;
}

int isEmpty(SqQueue *q) {
    return q->front == q->rear;
}

int isFull(SqQueue *q) {
    return (q->rear + 1) % MAXQ == q->front;
}

int enqueue(SqQueue *q, int x) {
    if (isFull(q)) return 0;
    q->data[q->rear] = x;
    q->rear = (q->rear + 1) % MAXQ;
    return 1;
}

int dequeue(SqQueue *q, int *x) {
    if (isEmpty(q)) return 0;
    *x = q->data[q->front];
    q->front = (q->front + 1) % MAXQ;
    return 1;
}`,
      tips: [
        '判空：`front == rear`；判满：`(rear + 1) % MAXQ == front`。',
        '这种写法牺牲一个存储单元，用来区分队空和队满。',
        '入队先存值再移动 rear，出队先取值再移动 front。',
        '循环队列的典型应用：BFS、杨辉三角、任务调度。'
      ]
    },

    /* ==================== 二叉树 ==================== */
    {
      id: 'tree-traverse',
      category: '二叉树',
      title: '二叉树三种遍历',
      tags: ['二叉树', '前序', '中序', '后序', '递归'],
      level: 2,
      desc: '前序、中序、后序的区别只在“访问根结点”的时机，递归结构完全相同。',
      code: `typedef struct TreeNode {
    int data;
    struct TreeNode *lchild, *rchild;
} TreeNode;

// 前序：根 → 左 → 右
void preOrder(TreeNode *t) {
    if (!t) return;
    printf("%d ", t->data);
    preOrder(t->lchild);
    preOrder(t->rchild);
}

// 中序：左 → 根 → 右
void inOrder(TreeNode *t) {
    if (!t) return;
    inOrder(t->lchild);
    printf("%d ", t->data);
    inOrder(t->rchild);
}

// 后序：左 → 右 → 根
void postOrder(TreeNode *t) {
    if (!t) return;
    postOrder(t->lchild);
    postOrder(t->rchild);
    printf("%d ", t->data);
}`,
      tips: [
        '先序第一个是根，后序最后一个是根，中序用来划分左右子树。',
        '三种遍历的递归代码只差 `printf` 的位置。',
        '非递归写法需要借助栈，属于进阶考点。',
        '二叉排序树的中序遍历是升序序列。'
      ]
    },
    {
      id: 'tree-stats',
      category: '二叉树',
      title: '二叉树深度、结点数、叶子数',
      tags: ['二叉树', '深度', '结点数', '叶子'],
      level: 2,
      desc: '三个统计都基于递归：空树返回 0，否则分别向左右子树递归。',
      code: `// 树的深度（结点层数）
int depth(TreeNode *t) {
    if (!t) return 0;
    int l = depth(t->lchild);
    int r = depth(t->rchild);
    return (l > r ? l : r) + 1;
}

// 结点总数
int countNodes(TreeNode *t) {
    if (!t) return 0;
    return 1 + countNodes(t->lchild) + countNodes(t->rchild);
}

// 叶子结点数
int countLeaves(TreeNode *t) {
    if (!t) return 0;
    if (!t->lchild && !t->rchild) return 1;
    return countLeaves(t->lchild) + countLeaves(t->rchild);
}`,
      tips: [
        '空树深度为 0，叶子结点数为 0，结点数为 0。',
        '深度也可以定义为边数，这时空树为 -1，要看题目约定。',
        '叶子结点：左右孩子都为空。',
        '统计类题目基本都是“递归处理左右子树 + 合并结果”。'
      ]
    },
    {
      id: 'tree-level',
      category: '二叉树',
      title: '二叉树层次遍历',
      tags: ['二叉树', '层次遍历', 'BFS', '队列'],
      level: 2,
      desc: '借助队列，一层一层地访问结点，是 BFS 在二叉树上的应用。',
      code: `void levelOrder(TreeNode *root) {
    if (!root) return;

    TreeNode *q[100];
    int front = 0, rear = 0;
    q[rear++] = root;                 // 根结点入队

    while (front < rear) {
        TreeNode *t = q[front++];     // 出队
        printf("%d ", t->data);

        if (t->lchild) q[rear++] = t->lchild;
        if (t->rchild) q[rear++] = t->rchild;
    }
}`,
      tips: [
        '队列先进先出，保证同一层从左到右访问。',
        '循环条件是 `front < rear`，不要写成 `front <= rear`。',
        '入队前判断孩子是否为空。',
        '需要按层换行时，可以在每轮循环开始时记录当前层的结点数。'
      ]
    },
    {
      id: 'tree-bst',
      category: '二叉树',
      title: '二叉排序树插入与查找',
      tags: ['BST', '二叉排序树', '插入', '查找'],
      level: 2,
      desc: '左子树所有结点小于根，右子树所有结点大于根。插入和查找都沿着比较路径走。',
      code: `// 插入，返回新的根
TreeNode *bstInsert(TreeNode *t, int x) {
    if (!t) {
        t = (TreeNode *)malloc(sizeof(TreeNode));
        t->data = x;
        t->lchild = t->rchild = NULL;
        return t;
    }
    if (x < t->data)
        t->lchild = bstInsert(t->lchild, x);
    else if (x > t->data)
        t->rchild = bstInsert(t->rchild, x);
    // x == t->data 时通常不重复插入
    return t;
}

// 查找
TreeNode *bstSearch(TreeNode *t, int x) {
    while (t) {
        if (x == t->data) return t;
        t = (x < t->data) ? t->lchild : t->rchild;
    }
    return NULL;
}`,
      tips: [
        'BST 的中序遍历结果是升序序列。',
        '插入时相等元素一般不重复插入，具体看题目要求。',
        '删除结点分三种情况：叶子、只有一个孩子、有两个孩子。',
        '如果插入序列有序，BST 会退化成链表，查找变为 O(n)。'
      ]
    },

    /* ==================== 递归 ==================== */
    {
      id: 'rec-fact-fib',
      category: '递归',
      title: '递归求阶乘与斐波那契',
      tags: ['递归', '阶乘', '斐波那契'],
      level: 2,
      desc: '递归三要素：终止条件、递归调用、结果合并。阶乘和斐波那契是最基础的递归模型。',
      code: `long long fact(int n) {
    if (n <= 1) return 1;          // 终止条件
    return n * fact(n - 1);        // 递归调用
}

long long fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
      tips: [
        '递归必须有终止条件，否则会无限递归导致栈溢出。',
        '递归斐波那契的时间复杂度是 O(2^n)，n 较大时要改成循环或记忆化。',
        '阶乘增长很快，13 以上就可能超过 `int`。',
        '递归代码通常可以改写成迭代，考试也常要求两种写法。'
      ]
    },
    {
      id: 'rec-hanoi',
      category: '递归',
      title: '汉诺塔',
      tags: ['递归', '汉诺塔', 'hanoi'],
      level: 2,
      desc: '把 n-1 个盘子先移到辅助柱，再把最大盘移到目标柱，最后把 n-1 个盘子移过去。',
      code: `// 把 n 个盘子从 a 借助 b 移到 c
void hanoi(int n, char a, char b, char c) {
    if (n == 1) {
        printf("%c -> %c\\n", a, c);
        return;
    }

    hanoi(n - 1, a, c, b);     // 上面 n-1 个移到 b
    printf("%c -> %c\\n", a, c); // 最大盘移到 c
    hanoi(n - 1, b, a, c);     // b 上的 n-1 个移到 c
}`,
      tips: [
        'n 个盘子需要移动 2^n - 1 次。',
        '递归调用的参数顺序是考试易错点，注意“借助柱”和“目标柱”的交换。',
        'n=1 是终止条件，直接移动。',
        '汉诺塔是理解递归调用栈的经典例子。'
      ]
    },
    {
      id: 'rec-perm',
      category: '递归',
      title: '全排列',
      tags: ['递归', '全排列', '回溯', '交换'],
      level: 2,
      desc: '固定第 k 位，枚举后面每个字符与它交换，递归处理第 k+1 位，最后交换回来。',
      code: `void perm(char s[], int k, int n) {
    if (k == n) {
        puts(s);                  // 得到一个排列
        return;
    }

    for (int i = k; i < n; i++) {
        char t = s[k]; s[k] = s[i]; s[i] = t;
        perm(s, k + 1, n);
        t = s[k]; s[k] = s[i]; s[i] = t;   // 回溯
    }
}`,
      tips: [
        '交换后递归，递归返回后必须交换回来，这一步叫回溯。',
        'n 个不同元素的全排列有 n! 个。',
        '如果字符串有重复字符，需要额外去重，否则会输出重复排列。',
        '调用示例：`char s[] = "abc"; perm(s, 0, 3);`。'
      ]
    },
    {
      id: 'rec-array',
      category: '递归',
      title: '递归求数组最大值与和',
      tags: ['递归', '数组', '最大值', '求和'],
      level: 1,
      desc: '把“前 n 个元素”的问题拆成“前 n-1 个元素”和“第 n 个元素”，是递归思维的入门题。',
      code: `int maxRec(int a[], int n) {
    if (n == 1) return a[0];
    int m = maxRec(a, n - 1);
    return a[n - 1] > m ? a[n - 1] : m;
}

int sumRec(int a[], int n) {
    if (n == 0) return 0;
    return a[n - 1] + sumRec(a, n - 1);
}`,
      tips: [
        '求最大值时 `n` 至少为 1，空数组没有最大值。',
        '求和时 `n == 0` 返回 0，可以自然处理空数组。',
        '递归深度是 n，n 很大时可能栈溢出，实际更适合循环。',
        '这类题重点在于写出正确的“规模缩小”关系。'
      ]
    },
  );
})();


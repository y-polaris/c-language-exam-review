(function () {
  const T = window.TOPICS;

  T.push(
    /* ==================== 文件输入输出 ==================== */
    {
      id: 'file-open-close',
      category: '文件输入输出',
      title: '文件指针、fopen 与 fclose',
      tags: ['文件', 'FILE', 'fopen', 'fclose', '文件指针'],
      level: 3,
      desc: '文件操作有固定的四步：打开、检查是否成功、读或写、关闭。FILE * 是文件指针，所有文件函数都要通过它操作文件。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">固定四步</span>
    <h3>文件操作的通用流程</h3>
  </div>
  <div class="file-flow">
    <div class="flow-step"><b>1</b><span>fopen 打开</span></div>
    <div class="flow-arrow">→</div>
    <div class="flow-step"><b>2</b><span>检查 NULL</span></div>
    <div class="flow-arrow">→</div>
    <div class="flow-step"><b>3</b><span>读 / 写</span></div>
    <div class="flow-arrow">→</div>
    <div class="flow-step"><b>4</b><span>fclose 关闭</span></div>
  </div>
  <div class="callout"><strong>最重要：</strong>fopen 后必须判断是否为 NULL，结束前必须 fclose。忘记关闭可能导致数据没有真正写入磁盘。</div>
</div>`,
      code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("demo.txt", "w");
    if (fp == NULL) {
        perror("fopen");
        return 1;
    }

    fputs("Hello, file!\\n", fp);

    if (fclose(fp) != 0) {
        perror("fclose");
        return 1;
    }
    return 0;
}`,
      tips: [
        '`FILE *` 是文件指针，打开、读写、关闭都要用它。',
        '`fopen` 失败返回 NULL，必须判断；`perror` 可以输出失败原因。',
        '`fclose` 成功返回 0，失败返回 EOF；关闭后不要再读写该文件。',
        '相对路径是相对于程序运行目录，不是相对于 .c 源文件所在目录。'
      ]
    },
    {
      id: 'file-modes',
      category: '文件输入输出',
      title: '文件打开模式：r / w / a / +',
      tags: ['fopen', '模式', 'r', 'w', 'a', '追加', '二进制'],
      level: 3,
      desc: 'r 只读、w 清空重写、a 追加；加 + 表示可读可写，加 b 表示二进制模式。选错模式可能清空原文件。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">模式速查</span>
    <h3>r / w / a 到底有什么区别？</h3>
  </div>
  <div class="size-table-wrap">
    <table class="size-table">
      <thead>
        <tr><th>模式</th><th>含义</th><th>文件必须存在</th><th>说明</th></tr>
      </thead>
      <tbody>
        <tr><td>"r"</td><td>只读</td><td>是</td><td>从开头读，不能写</td></tr>
        <tr><td>"w"</td><td>只写</td><td>否，自动创建</td><td>清空原内容，从开头写</td></tr>
        <tr><td>"a"</td><td>追加</td><td>否，自动创建</td><td>总是写到文件末尾</td></tr>
        <tr><td>"r+"</td><td>读写</td><td>是</td><td>从开头读写，不清空</td></tr>
        <tr><td>"w+"</td><td>读写</td><td>否，自动创建</td><td>清空原内容，可读写</td></tr>
        <tr><td>"a+"</td><td>读写</td><td>否，自动创建</td><td>读从开头，写总是末尾</td></tr>
        <tr><td>"rb" / "wb" / "ab"</td><td>二进制</td><td>同上</td><td>不做换行转换，Windows 下常用</td></tr>
      </tbody>
    </table>
  </div>
  <div class="callout warn"><strong>危险模式：</strong>"w" 会清空原文件。只想在末尾追加内容时用 "a"，不要用 "w"。</div>
</div>`,
      code: `FILE *fp = fopen("score.txt", "a");   // 追加，不存在则创建
if (fp == NULL) {
    perror("fopen");
    return 1;
}

fprintf(fp, "%s %d\\n", "Tom", 90);
fclose(fp);`,
      tips: [
        '`"w"` 会截断文件：只要打开成功，原内容就没了，哪怕后面什么都不写。',
        '`"a"` 是追加模式，写入位置永远在文件末尾，即使中途用了 fseek。',
        '加 `+` 表示同时可读可写，例如 `"r+"` 可读可写且不清空原文件。',
        '`b` 表示二进制模式；Windows 下文本模式会把 `\\n` 转成 `\\r\\n`，二进制模式不会。',
        '`+` 模式在读写切换时，通常要先 `fseek` 或 `fflush`，否则可能读到旧缓冲区或写入位置不符合预期。'
      ]
    },
    {
      id: 'file-char-io',
      category: '文件输入输出',
      title: '字符读写：fgetc 与 fputc',
      tags: ['fgetc', 'fputc', '字符', 'EOF', '文件复制'],
      level: 3,
      desc: '一次读写一个字符，适合逐字符处理、统计和文本复制。fgetc 返回 int，必须用 int 接收才能正确判断 EOF。',
      code: `#include <stdio.h>

int main(void) {
    FILE *in = fopen("in.txt", "r");
    FILE *out = fopen("out.txt", "w");
    if (in == NULL || out == NULL) {
        perror("fopen");
        if (in) fclose(in);
        if (out) fclose(out);
        return 1;
    }

    int ch;
    while ((ch = fgetc(in)) != EOF) {
        fputc(ch, out);
    }

    fclose(in);
    fclose(out);
    return 0;
}`,
      tips: [
        '`fgetc` 返回 int，不要用 char 接收；char 可能是无符号的，永远等不到 EOF。',
        '`fputc(ch, fp)` 一次写一个字符，返回值是写入的字符或 EOF。',
        'EOF 是一个负的 int 常量，通常是 -1，不是文件里的某个字符。',
        '处理图片、压缩包等二进制文件时，模式要用 `"rb"` 和 `"wb"`。'
      ]
    },
    {
      id: 'file-line-io',
      category: '文件输入输出',
      title: '字符串读写：fgets 与 fputs',
      tags: ['fgets', 'fputs', '按行读取', '字符串', '换行'],
      level: 3,
      desc: 'fgets 按行读取，最多读 n-1 个字符，并自动补 \\0；它会保留换行符。fputs 写入字符串，但不会自动加换行。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">三个细节</span>
    <h3>fgets 的读入规则</h3>
  </div>
  <div class="callout">
    <strong>1.</strong> 最多读 n-1 个字符，最后补 '\\0'；<br>
    <strong>2.</strong> 遇到换行就读入并保留；<br>
    <strong>3.</strong> 文件结束或出错时返回 NULL。
  </div>
</div>`,
      code: `char line[256];

// 按行读取并输出
while (fgets(line, sizeof(line), fp) != NULL) {
    printf("%s", line);          // line 里自带换行符
}

// 写入字符串
fputs("第一行\\n", fp);
fputs("第二行\\n", fp);          // fputs 不会自动加换行`,
      tips: [
        '`fgets(buf, n, fp)` 最多读 n-1 个字符，第 n 个位置放 `\\0`。',
        '`fgets` 会保留行末的换行符；不想要换行可以手动把 `\\n` 改成 `\\0`。',
        '`fputs` 不会自动追加换行；`puts` 会自动加换行，但输出到标准输出。',
        '绝对不要用 `gets`，它不检查缓冲区大小，已经不再安全。'
      ]
    },
    {
      id: 'file-format-io',
      category: '文件输入输出',
      title: '格式化读写：fprintf 与 fscanf',
      tags: ['fprintf', 'fscanf', '格式化', '文本文件', '%lf', '返回值'],
      level: 3,
      desc: 'fprintf 把格式化的文本写入文件，fscanf 从文件按格式读取。一个负责写，一个负责读；返回值含义完全不同，是本节重点。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">先分清方向</span>
    <h3>fprintf 负责写，fscanf 负责读</h3>
  </div>
  <div class="unit-compare">
    <div class="compare-card"><h4>fprintf：写文件</h4><p><b>int fprintf(FILE *fp, const char *format, ...)</b><br>返回写入的字符数；失败返回负数。</p></div>
    <div class="compare-card"><h4>fscanf：读文件</h4><p><b>int fscanf(FILE *fp, const char *format, ...)</b><br>返回成功赋值的项数；输入失败或 EOF 返回 EOF。</p></div>
  </div>
  <div class="size-table-wrap" style="margin-top:14px;">
    <table class="size-table">
      <thead>
        <tr><th>类型</th><th>printf / fprintf</th><th>scanf / fscanf</th><th>备注</th></tr>
      </thead>
      <tbody>
        <tr><td>int</td><td>%d</td><td>%d</td><td>最常用</td></tr>
        <tr><td>unsigned</td><td>%u</td><td>%u</td><td>无符号整数</td></tr>
        <tr><td>long</td><td>%ld</td><td>%ld</td><td>Windows 64 位仍是 4 字节</td></tr>
        <tr><td>long long</td><td>%lld</td><td>%lld</td><td>64 位整数</td></tr>
        <tr><td>float</td><td>%f</td><td>%f</td><td>scanf 读 float 用 %f</td></tr>
        <tr class="highlight"><td>double</td><td>%f</td><td>%lf</td><td>printf 用 %f，scanf 用 %lf</td></tr>
        <tr><td>char</td><td>%c</td><td>%c</td><td>%c 不跳过空白字符</td></tr>
        <tr><td>字符串</td><td>%s</td><td>%s</td><td>遇到空白停止</td></tr>
        <tr><td>size_t</td><td>%zu</td><td>%zu</td><td>sizeof 的返回类型</td></tr>
        <tr><td>十六进制</td><td>%x</td><td>%x</td><td>小写十六进制</td></tr>
      </tbody>
    </table>
  </div>
  <div class="callout"><strong>一句话：</strong>fprintf 返回“写了多少个字符”，fscanf 返回“成功读到了几项”。</div>
</div>`,
      code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("scores.txt", "w");
    if (!fp) { perror("fopen"); return 1; }

    int n1 = fprintf(fp, "%d %s %.2f\\n", 1, "Tom", 92.5);
    int n2 = fprintf(fp, "%d %s %.2f\\n", 2, "Jerry", 88.0);
    printf("fprintf 返回：%d, %d\\n", n1, n2);   // 写入的字符数
    fclose(fp);

    fp = fopen("scores.txt", "r");
    if (!fp) { perror("fopen"); return 1; }

    int id, ret;
    char name[32];
    double score;

    while ((ret = fscanf(fp, "%d %s %lf", &id, name, &score)) == 3) {
        printf("%d %s %.1f\\n", id, name, score);
    }

    if (ret == EOF)
        printf("正常读到文件结尾\\n");
    else if (ret != 3)
        printf("格式不匹配，只成功读了 %d 项\\n", ret);

    fclose(fp);
    return 0;
}`,
      tips: [
        '`fprintf` 返回写入的字符数；`fscanf` 返回成功赋值的项数，两者不要混淆。',
        '读 double 用 `%lf`，输出 double 用 `%f`；float 输入输出都用 `%f`。',
        '`%s` 遇到空格或换行就停止；要读带空格的一整行，用 `%[^\\n]` 或 `fgets`。',
        '用 `while (fscanf(...) == 3)` 控制循环，比 `while (!feof(fp))` 更可靠。',
        '`fscanf` 成功读到几项就返回几；一项都没读到且遇到文件尾返回 EOF；格式不匹配可能返回 0。',
        '格式字符串必须和文件内容匹配；多余的空格、缺失的字段都会导致读取提前结束。'
      ]
    },
    {
      id: 'file-fscanf-pitfalls',
      category: '文件输入输出',
      title: 'fprintf / fscanf 易错点与返回值',
      tags: ['fscanf返回值', '%s', '%c', '%lf', 'feof', '格式化', '易错点'],
      level: 3,
      desc: 'fscanf 的返回值、空白字符和 %s / %c 的行为是考试最容易错的地方。记住：返回成功项数，%s 遇到空白就停，%c 不跳过空白。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">四个高频坑</span>
    <h3>fscanf 到底难在哪？</h3>
  </div>
  <div class="size-table-wrap">
    <table class="size-table">
      <thead>
        <tr><th>写法</th><th>实际行为</th><th>建议</th></tr>
      </thead>
      <tbody>
        <tr><td>fscanf(fp, "%s", name)</td><td>遇到空格 / 换行就停止</td><td>带空格用 %[^\n] 或 fgets</td></tr>
        <tr><td>fscanf(fp, "%c", &ch)</td><td>不会跳过空白，可能读到换行</td><td>写成 " %c"</td></tr>
        <tr><td>while (!feof(fp))</td><td>可能多读一次</td><td>用返回值 == 项数</td></tr>
        <tr><td>fscanf(fp, "%f", &d)</td><td>double 用 %f 是错的</td><td>double 输入用 %lf</td></tr>
      </tbody>
    </table>
  </div>
  <div class="callout warn"><strong>返回值规则：</strong>成功读到几项就返回几；一项都没读到且遇到文件尾返回 EOF；格式不匹配可能返回 0。</div>
</div>`,
      code: `// 1) 读数字：用返回值控制循环
int id;
double score;
while (fscanf(fp, "%d %lf", &id, &score) == 2) {
    printf("%d %.2f\\n", id, score);
}

// 2) 读带空格的一整行（不含换行）
char line[128];
if (fscanf(fp, " %127[^\\n]", line) == 1) {
    printf("line = %s\\n", line);
}

// 3) 读一个字符，跳过前面的空白
char ch;
if (fscanf(fp, " %c", &ch) == 1) {
    printf("ch = %c\\n", ch);
}

// 4) 判断是正常结束还是读错误
if (feof(fp))       printf("正常读到文件尾\\n");
else if (ferror(fp)) perror("fscanf");`,
      tips: [
        '`fscanf` 返回成功赋值的项数；不要用 `while (!feof(fp))` 控制循环。',
        '`%s` 遇到空白就停止；姓名、地址等带空格的内容要用 `fgets` 或 `%[^\\n]`。',
        '`%c` 不会跳过空白字符；想跳过换行和空格，格式写成 `" %c"`。',
        '`double` 输入必须用 `%lf`，`float` 输入用 `%f`；输出时 float/double 都用 `%f`。',
        '格式不匹配时 `fscanf` 可能返回 0；如果循环条件只写 `!= EOF`，可能陷入死循环。',
        '读字符串数组不要加 `&`：`fscanf(fp, "%s", name)`；读 int/double 要加 `&`。'
      ]
    },    {
      id: 'file-binary-io',
      category: '文件输入输出',
      title: '二进制块读写：fread 与 fwrite',
      tags: ['fread', 'fwrite', '二进制', '结构体', 'rb', 'wb'],
      level: 3,
      desc: 'fread / fwrite 按“块”读写原始字节，适合结构体、数组、图片等二进制数据。参数顺序是：指针、每块大小、块数、文件指针。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">两种视角</span>
    <h3>文本文件 vs 二进制文件</h3>
  </div>
  <div class="unit-compare">
    <div class="compare-card"><h4>文本模式</h4><p><b>fprintf / fscanf / fgets</b><br>人能直接看懂；Windows 下换行会转换；适合 .txt、.csv。</p></div>
    <div class="compare-card"><h4>二进制模式</h4><p><b>fread / fwrite</b><br>按原始字节读写；不做换行转换；适合图片、结构体数据。</p></div>
  </div>
  <div class="callout"><strong>记忆：</strong>要“看得懂”用文本模式，要“原样保存”用二进制模式。</div>
</div>`,
      code: `#include <stdio.h>

typedef struct {
    int id;
    char name[20];
    double score;
} Student;

int main(void) {
    Student s = {1, "Tom", 92.5};

    FILE *fp = fopen("student.dat", "wb");
    if (!fp) { perror("fopen"); return 1; }
    fwrite(&s, sizeof(Student), 1, fp);
    fclose(fp);

    Student t;
    fp = fopen("student.dat", "rb");
    if (!fp) { perror("fopen"); return 1; }
    size_t n = fread(&t, sizeof(Student), 1, fp);
    fclose(fp);

    if (n == 1)
        printf("%d %s %.1f\\n", t.id, t.name, t.score);
    return 0;
}`,
      tips: [
        '`fwrite(ptr, size, count, fp)` 返回成功写入的块数；`fread` 返回成功读到的块数。',
        '二进制模式用 `"wb"` / `"rb"`，避免 Windows 下的换行转换。',
        '`sizeof(Student)` 可能包含内存对齐填充，所以结构体文件会比成员之和更大。',
        '直接把结构体按二进制写入，换编译器或平台后可能读不出来，不适合跨平台交换。'
      ]
    },
  );

  T.push(
    {
      id: 'file-position',
      category: '文件输入输出',
      title: '文件定位：fseek、ftell 与 rewind',
      tags: ['fseek', 'ftell', 'rewind', 'SEEK_SET', 'SEEK_CUR', 'SEEK_END', '文件大小'],
      level: 2,
      desc: '文件内部有一个“位置指针”。fseek 移动到指定位置，ftell 返回当前位置，rewind 回到文件开头。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">三个起点</span>
    <h3>fseek 的 whence 参数</h3>
  </div>
  <div class="seek-grid">
    <div class="formula-card"><span>文件开头</span><b>SEEK_SET</b></div>
    <div class="formula-card"><span>当前位置</span><b>SEEK_CUR</b></div>
    <div class="formula-card"><span>文件末尾</span><b>SEEK_END</b></div>
  </div>
  <div class="callout">求文件大小：<code>fseek(fp, 0, SEEK_END); long size = ftell(fp); rewind(fp);</code></div>
</div>`,
      code: `#include <stdio.h>

// 1) 求文件大小
fseek(fp, 0, SEEK_END);
long size = ftell(fp);
rewind(fp);
printf("size = %ld bytes\\n", size);

// 2) 定位到第 i 条记录（假设 Student 已定义）
fseek(fp, (long)i * sizeof(Student), SEEK_SET);
fread(&s, sizeof(Student), 1, fp);

// 3) 从当前位置往后移动 10 个字节
fseek(fp, 10, SEEK_CUR);`,
      tips: [
        '`fseek(fp, offset, whence)`：offset 是偏移量，whence 决定从哪个位置开始算。',
        '`ftell(fp)` 返回当前位置，失败时返回 -1；求文件大小时常用于 SEEK_END。',
        '`rewind(fp)` 回到文件开头，并清除错误标志。',
        '文本模式下不要随意用字节偏移定位；二进制模式（rb）定位更可靠。',
        '大文件超过 2GB 时，long 可能不够用，Windows 可用 `_fseeki64` / `_ftelli64`。'
      ]
    },
    {
      id: 'file-eof',
      category: '文件输入输出',
      title: 'EOF 与 feof 的正确用法',
      tags: ['EOF', 'feof', 'ferror', '文件结束'],
      level: 3,
      desc: '不要用 while (!feof(fp)) 控制循环。feof 只有在读操作碰到文件尾之后才变真，容易多处理一次。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">正确姿势</span>
    <h3>用读函数的返回值判断结束</h3>
  </div>
  <div class="unit-compare">
    <div class="compare-card"><h4>推荐</h4><p><b>while ((ch = fgetc(fp)) != EOF)</b><br>读到什么就处理什么，最可靠。</p></div>
    <div class="compare-card"><h4>不推荐</h4><p><b>while (!feof(fp))</b><br>feof 只有在读到文件尾之后才变真，可能多执行一次。</p></div>
  </div>
  <div class="callout warn"><strong>记住：</strong>feof 表示“已经读到文件尾”，不是“文件还有内容”。</div>
</div>`,
      code: `// 推荐：用读函数的返回值判断
int ch;
while ((ch = fgetc(fp)) != EOF) {
    putchar(ch);
}

// 不推荐：用 feof 控制循环
while (!feof(fp)) {
    int ch = fgetc(fp);
    // 最后一次读到 EOF 后，循环体还可能再执行一次
}`,
      tips: [
        '`feof(fp)` 只有在一次读操作失败并碰到文件尾之后才返回真。',
        '文本读取常用 `fgetc` 的返回值判断；块读取用 `fread` 返回的块数判断。',
        '`ferror(fp)` 用来判断是否发生读错误；feof 只表示文件结束，不表示出错。',
        '`EOF` 通常是 -1，必须用 int 接收 fgetc 的返回值。'
      ]
    },
    {
      id: 'file-count',
      category: '文件输入输出',
      title: '统计文件字符、行、单词',
      tags: ['统计', '字符', '行数', '单词', 'fgetc', '文件'],
      level: 2,
      desc: '逐字符读取文件，同时统计字符数、行数和单词数。注意最后一行可能没有换行符。',
      code: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    FILE *fp = fopen("data.txt", "r");
    if (!fp) { perror("fopen"); return 1; }

    int ch, last = 0;
    int chars = 0, lines = 0, words = 0, inWord = 0;

    while ((ch = fgetc(fp)) != EOF) {
        chars++;
        if (ch == '\\n') lines++;

        if (isspace(ch)) {
            inWord = 0;
        } else if (!inWord) {
            words++;
            inWord = 1;
        }
        last = ch;
    }

    if (chars > 0 && last != '\\n') lines++;   // 最后一行没有换行

    fclose(fp);
    printf("chars=%d lines=%d words=%d\\n", chars, lines, words);
    return 0;
}`,
      tips: [
        '`isspace` 包括空格、制表符、换行符等空白字符。',
        '`inWord` 状态用于避免连续多个空格被统计成多个单词。',
        '行数通常统计换行符的个数；最后一行没有换行时要额外加 1。',
        '`chars` 包含换行符；如果题目要求“可见字符”，需要过滤空白字符。'
      ]
    },
    {
      id: 'file-copy',
      category: '文件输入输出',
      title: '文件复制（二进制安全）',
      tags: ['文件复制', 'fread', 'fwrite', '缓冲区', '二进制'],
      level: 3,
      desc: '用固定大小的缓冲区循环读取、写入，既能复制文本文件，也能复制图片、压缩包等二进制文件。',
      code: `#include <stdio.h>

int main(void) {
    FILE *in = fopen("source.bin", "rb");
    FILE *out = fopen("target.bin", "wb");
    if (!in || !out) {
        perror("fopen");
        if (in) fclose(in);
        if (out) fclose(out);
        return 1;
    }

    char buf[4096];
    size_t n;
    while ((n = fread(buf, 1, sizeof(buf), in)) > 0) {
        if (fwrite(buf, 1, n, out) != n) {
            perror("fwrite");
            fclose(in);
            fclose(out);
            return 1;
        }
    }

    if (ferror(in)) perror("fread");

    fclose(in);
    fclose(out);
    return 0;
}`,
      tips: [
        '`fread(buf, 1, sizeof(buf), in)` 每次最多读一个缓冲区大小的字节。',
        '`fwrite` 的返回值必须等于 n，否则说明写入不完整。',
        '用 `rb` / `wb` 复制二进制文件，避免 Windows 把换行符转换掉。',
        '缓冲区常用 4KB 或 8KB；缓冲区越大，读写次数越少。',
        '循环结束后用 `ferror(in)` 判断是正常结束还是读错误。'
      ]
    },
    {
      id: 'file-struct',
      category: '文件输入输出',
      title: '结构体数组文件读写',
      tags: ['结构体', 'fread', 'fwrite', '数组', '学生成绩'],
      level: 3,
      desc: '把结构体数组整体写入二进制文件，再整体读回，是学生成绩管理、通讯录等综合题的常用写法。',
      code: `#include <stdio.h>

typedef struct {
    int id;
    char name[20];
    double score;
} Student;

int main(void) {
    Student a[3] = {
        {1, "Tom", 92.5},
        {2, "Jerry", 88.0},
        {3, "Alice", 95.5}
    };

    FILE *fp = fopen("students.dat", "wb");
    if (!fp) { perror("fopen"); return 1; }

    size_t written = fwrite(a, sizeof(Student), 3, fp);
    fclose(fp);
    printf("written = %zu\\n", written);

    Student b[3];
    fp = fopen("students.dat", "rb");
    if (!fp) { perror("fopen"); return 1; }

    size_t readCount = fread(b, sizeof(Student), 3, fp);
    fclose(fp);

    for (size_t i = 0; i < readCount; i++)
        printf("%d %s %.1f\\n", b[i].id, b[i].name, b[i].score);

    return 0;
}`,
      tips: [
        '`fwrite(数组名, sizeof(Student), 3, fp)` 一次写入 3 条记录。',
        '`fread` 返回实际读到的块数，要用它控制输出，不要假设一定读满。',
        '结构体二进制文件中可能包含对齐填充，文件大小不等于成员大小简单相加。',
        '需要跨平台或给人看时，用 `fprintf` / `fscanf` 写成文本格式更稳妥。'
      ]
    },
    {
      id: 'file-xor',
      category: '文件输入输出',
      title: '文件加密与解密（异或）',
      tags: ['异或', '加密', '解密', '文件', '二进制'],
      level: 2,
      desc: '把每个字节与同一个密钥异或，加密后再异或一次就能恢复原文。这是文件 I/O 章节常见的综合练习。',
      code: `#include <stdio.h>

void xorFile(const char *inName, const char *outName,
             unsigned char key) {
    FILE *in = fopen(inName, "rb");
    FILE *out = fopen(outName, "wb");
    if (!in || !out) {
        perror("fopen");
        if (in) fclose(in);
        if (out) fclose(out);
        return;
    }

    int ch;
    while ((ch = fgetc(in)) != EOF)
        fputc(ch ^ key, out);

    fclose(in);
    fclose(out);
}

int main(void) {
    xorFile("plain.txt", "secret.bin", 0x5A);
    xorFile("secret.bin", "restored.txt", 0x5A);
    return 0;
}`,
      tips: [
        '异或两次使用同一个密钥，数据就会恢复：`(x ^ k) ^ k == x`。',
        '处理任意文件时用 `"rb"` / `"wb"`，避免文本模式的换行转换。',
        'key 取 0~255；key 为 0 时相当于不加密。',
        '`fgetc` 返回 int，`fputc` 接收 int，但实际写出的是低 8 位。',
        '这种异或加密只适合教学，不能当作真正的安全加密。'
      ]
    },
    {
      id: 'file-functions-reference',
      category: '文件输入输出',
      title: '文件 I/O 函数总表与注意事项',
      tags: ['文件函数', 'fopen', 'fclose', 'fgetc', 'fgets', 'fprintf', 'fscanf', 'fread', 'fwrite', 'fseek', 'feof', 'ferror'],
      level: 3,
      desc: '把文件操作函数按“打开、读写、定位、状态、管理”分类整理。考前看这一页，能快速判断该用哪个函数、返回值和易错点。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">函数地图</span>
    <h3>文件操作常用函数总表</h3>
  </div>
  <div class="seek-grid">
    <div class="formula-card"><span>打开 / 关闭</span><b>fopen · fclose</b></div>
    <div class="formula-card"><span>字符读写</span><b>fgetc · fputc</b></div>
    <div class="formula-card"><span>行 / 格式化</span><b>fgets · fprintf</b></div>
    <div class="formula-card"><span>二进制块</span><b>fread · fwrite</b></div>
    <div class="formula-card"><span>定位 / 状态</span><b>fseek · feof</b></div>
    <div class="formula-card"><span>文件管理</span><b>remove · rename</b></div>
  </div>
  <div class="size-table-wrap" style="margin-top:14px;">
    <table class="size-table file-func-table">
      <thead>
        <tr><th>分类</th><th>函数</th><th>作用</th><th>返回值 / 注意点</th></tr>
      </thead>
      <tbody>
        <tr><td>打开 / 关闭</td><td><code>fopen</code></td><td>打开文件</td><td>失败返回 <code>NULL</code>，必须判断</td></tr>
        <tr><td>打开 / 关闭</td><td><code>fclose</code></td><td>关闭文件</td><td>成功返回 0，失败返回 <code>EOF</code></td></tr>
        <tr><td>打开 / 关闭</td><td><code>freopen</code></td><td>重定向一个流</td><td>失败返回 <code>NULL</code>（了解）</td></tr>
        <tr><td>字符</td><td><code>fgetc</code></td><td>读一个字符</td><td>返回 <code>int</code>；文件尾或错误返回 <code>EOF</code></td></tr>
        <tr><td>字符</td><td><code>fputc</code></td><td>写一个字符</td><td>成功返回写入的字符，失败返回 <code>EOF</code></td></tr>
        <tr><td>字符</td><td><code>getc</code> / <code>putc</code></td><td>字符读写</td><td>类似 fgetc / fputc，可能是宏</td></tr>
        <tr><td>字符</td><td><code>getchar</code> / <code>putchar</code></td><td>标准输入 / 输出</td><td>等价于 stdin / stdout 版本</td></tr>
        <tr><td>字符</td><td><code>ungetc</code></td><td>退回一个字符</td><td>成功返回 c，失败返回 <code>EOF</code>；只保证退 1 个</td></tr>
        <tr><td>行</td><td><code>fgets</code></td><td>读一行</td><td>成功返回 s，文件尾 / 错误返回 <code>NULL</code>；保留换行</td></tr>
        <tr><td>行</td><td><code>fputs</code></td><td>写字符串</td><td>成功返回非负值，失败返回 <code>EOF</code>；不自动加换行</td></tr>
        <tr><td>行</td><td><code>puts</code></td><td>输出字符串到 stdout</td><td>自动追加换行；成功返回非负值</td></tr>
        <tr><td>格式化</td><td><code>fprintf</code></td><td>格式化写入文件</td><td>返回写入的字符数；失败返回负数</td></tr>
        <tr><td>格式化</td><td><code>fscanf</code></td><td>格式化读取文件</td><td>返回成功赋值的项数；输入失败 / 文件尾返回 <code>EOF</code></td></tr>
        <tr><td>格式化</td><td><code>sprintf</code></td><td>格式化写入字符串</td><td>不检查长度，可能溢出，不推荐</td></tr>
        <tr><td>格式化</td><td><code>snprintf</code></td><td>安全地格式化写入字符串</td><td>返回“本应写入”的长度；可能大于缓冲区表示截断</td></tr>
        <tr><td>格式化</td><td><code>sscanf</code></td><td>从字符串按格式读取</td><td>返回成功项数；常用于解析一行文本</td></tr>
        <tr><td>二进制</td><td><code>fread</code></td><td>按块读</td><td>返回实际读到的块数；可能小于请求块数</td></tr>
        <tr><td>二进制</td><td><code>fwrite</code></td><td>按块写</td><td>返回实际写入的块数；必须检查是否等于请求值</td></tr>
        <tr><td>定位</td><td><code>fseek</code></td><td>移动文件位置</td><td>成功返回 0，失败返回非 0</td></tr>
        <tr><td>定位</td><td><code>ftell</code></td><td>取得当前位置</td><td>失败返回 -1L；求文件大小时常用</td></tr>
        <tr><td>定位</td><td><code>rewind</code></td><td>回到文件开头</td><td>无返回值；同时清除错误标志</td></tr>
        <tr><td>定位</td><td><code>fgetpos</code> / <code>fsetpos</code></td><td>获取 / 设置位置</td><td>成功返回 0；使用 <code>fpos_t</code> 保存位置</td></tr>
        <tr><td>状态</td><td><code>feof</code></td><td>判断文件结束标志</td><td>只有读到文件尾之后才为真</td></tr>
        <tr><td>状态</td><td><code>ferror</code></td><td>判断错误标志</td><td>发生读写错误时返回非 0</td></tr>
        <tr><td>状态</td><td><code>clearerr</code></td><td>清除 EOF / 错误标志</td><td>无返回值；常与 feof / ferror 配合</td></tr>
        <tr><td>状态</td><td><code>fflush</code></td><td>刷新输出缓冲区</td><td>成功返回 0；只对输出流有标准定义</td></tr>
        <tr><td>管理</td><td><code>remove</code></td><td>删除文件</td><td>成功返回 0，失败返回非 0</td></tr>
        <tr><td>管理</td><td><code>rename</code></td><td>重命名 / 移动文件</td><td>成功返回 0，失败返回非 0</td></tr>
        <tr><td>管理</td><td><code>tmpfile</code></td><td>创建临时二进制文件</td><td>成功返回文件指针；关闭或程序结束时自动删除</td></tr>
        <tr><td>管理</td><td><code>tmpnam</code></td><td>生成临时文件名</td><td>不安全，不推荐使用（了解）</td></tr>
        <tr><td>管理</td><td><code>perror</code></td><td>输出错误信息</td><td>输出到 stderr，常放在 fopen 失败后</td></tr>
        <tr><td>缓冲区</td><td><code>setvbuf</code> / <code>setbuf</code></td><td>设置缓冲区</td><td>一般在打开文件后、读写前调用（了解）</td></tr>
        <tr><td>标准流</td><td><code>stdin</code> / <code>stdout</code> / <code>stderr</code></td><td>标准输入 / 输出 / 错误流</td><td>程序启动时自动打开，通常不需要手动关闭</td></tr>
      </tbody>
    </table>
  </div>
  <div class="callout"><strong>考试最常考：</strong>fopen / fclose、fgetc / fputc、fgets / fputs、fprintf / fscanf、fread / fwrite、fseek / ftell、feof / ferror。</div>
</div>`,
      code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    FILE *fp = fopen("data.txt", "r");
    if (fp == NULL) {
        perror("fopen");
        return EXIT_FAILURE;
    }

    char line[256];
    while (fgets(line, sizeof(line), fp) != NULL) {
        fputs(line, stdout);
    }

    if (ferror(fp)) {
        perror("read");
    }

    if (fclose(fp) == EOF) {
        perror("fclose");
        return EXIT_FAILURE;
    }

    return EXIT_SUCCESS;
}`,
      tips: [
        '`fopen` 失败返回 NULL，必须判断；`fclose` 结束前必须调用，成功返回 0。',
        '`fgetc` 返回 int，不要用 char 接收；`EOF` 通常是 -1。',
        '`fgets(buf, n, fp)` 最多读 n-1 个字符，会保留换行符，并自动补 `\\0`。',
        '`fscanf` 要检查返回的项数；读 double 用 `%lf`，`%s` 遇空白停止，`%c` 不跳过空白。',
        '`fread` / `fwrite` 返回实际读写的块数，必须和期望值比较。',
        '二进制文件用 `rb` / `wb`；文本模式在 Windows 下会转换换行符。',
        '`fseek` / `ftell` 在二进制模式下定位更可靠；文本模式的字节偏移不一定可移植。',
        '不要用 `while (!feof(fp))` 控制循环；用读函数的返回值判断结束。',
        '`fflush` 只对输出流有标准定义，不要写 `fflush(stdin)`。',
        '`gets` 和 `sprintf` 不安全，分别用 `fgets` 和 `snprintf` 代替。',
        '`remove` / `rename` 成功返回 0；`tmpfile` 创建的临时文件会自动删除。',
        '`ferror` 判断读写错误，`feof` 只表示文件结束，两者不要混用。'
      ]
    },
  );
})();





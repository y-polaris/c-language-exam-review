(function () {
  const T = window.TOPICS;

  T.push(
    /* ==================== 存储与数据类型 ==================== */
    {
      id: 'storage-units',
      category: '存储与数据类型',
      title: '存储单位换算：bit、Byte、KB、MB、GB',
      tags: ['bit', 'Byte', 'KB', 'MB', 'GB', 'TB', '单位换算', '1024', '字节'],
      level: 3,
      desc: '1 Byte = 8 bit，1 KB = 1024 B，1 MB = 1024 KB……记住“位与字节差 8 倍、容量每级乘 1024”，绝大多数换算题就不会乱。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">先看规律</span>
    <h3>从 bit 到 TB 的单位阶梯</h3>
  </div>
  <div class="unit-ladder">
    <div class="ladder-node"><b>bit</b><span>位</span></div>
    <div class="ladder-arrow">×8</div>
    <div class="ladder-node"><b>Byte</b><span>字节</span></div>
    <div class="ladder-arrow">×1024</div>
    <div class="ladder-node"><b>KB</b><span>千字节</span></div>
    <div class="ladder-arrow">×1024</div>
    <div class="ladder-node"><b>MB</b><span>兆字节</span></div>
    <div class="ladder-arrow">×1024</div>
    <div class="ladder-node"><b>GB</b><span>吉字节</span></div>
    <div class="ladder-arrow">×1024</div>
    <div class="ladder-node"><b>TB</b><span>太字节</span></div>
  </div>
  <div class="callout"><strong>记忆口诀：</strong>bit → Byte 是 ×8；Byte → KB → MB → GB → TB 每一级都是 ×1024。反过来就是 ÷8 或 ÷1024。</div>
</div>`,
      widget: 'unit-converter',
      code: `// 1 KB = 1024 B，用 long long 防止大容量溢出
const long long KB = 1024LL;
const long long MB = 1024LL * KB;
const long long GB = 1024LL * MB;
const long long TB = 1024LL * GB;

printf("1 KB = %lld B\\n", KB);
printf("1 MB = %lld B\\n", MB);
printf("1 GB = %lld B\\n", GB);
printf("1 TB = %lld B\\n", TB);`,
      tips: [
        'bit 是“位”，只能表示 0 或 1；Byte 是“字节”，1 Byte = 8 bit。注意大小写：小写 b 通常表示 bit，大写 B 表示 Byte。',
        '容量单位按 1024 递增：1 KB = 1024 B，1 MB = 1024 KB，1 GB = 1024 MB，1 TB = 1024 GB。',
        '网络带宽常用 Mbps（兆比特每秒），下载速度常用 MB/s（兆字节每秒），两者换算要除以 8。',
        '硬盘厂商标称常用 1000 进制：1 TB = 10^12 B；系统按 1024 换算后约显示 931 GB，这不是硬盘“缩水”。'
      ]
    },
    {
      id: 'storage-word-size',
      category: '存储与数据类型',
      title: '32 位 vs 64 位：到底差在哪？',
      tags: ['32位', '64位', '字长', '地址空间', '指针', '寻址'],
      level: 3,
      desc: '“多少位”通常指 CPU 的字长和指针宽度：32 位指针是 4 字节，64 位指针是 8 字节。它决定可寻址范围，但不等于 int、double 会翻倍。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">架构对比</span>
    <h3>32 位和 64 位分别意味着什么？</h3>
  </div>
  <div class="arch-grid">
    <article class="arch-card">
      <span class="arch-tag">32 位</span>
      <div class="arch-big">4 <span>字节 / 指针</span></div>
      <div class="bit-strip bits-32"></div>
      <p class="arch-caption">32 个地址位</p>
      <ul class="arch-list">
        <li><span>一个字</span><b>32 bit = 4 B</b></li>
        <li><span>指针大小</span><b>4 B</b></li>
        <li><span>理论寻址</span><b>2<sup>32</sup> B = 4 GiB</b></li>
      </ul>
    </article>
    <article class="arch-card accent">
      <span class="arch-tag">64 位</span>
      <div class="arch-big">8 <span>字节 / 指针</span></div>
      <div class="bit-strip bits-64"></div>
      <p class="arch-caption">64 个地址位</p>
      <ul class="arch-list">
        <li><span>一个字</span><b>64 bit = 8 B</b></li>
        <li><span>指针大小</span><b>8 B</b></li>
        <li><span>理论寻址</span><b>2<sup>64</sup> B = 16 EiB</b></li>
      </ul>
    </article>
  </div>
  <div class="formula-row">
    <div class="formula-card"><span>32 位地址空间</span><b>2<sup>32</sup> B = 4 GiB</b></div>
    <div class="formula-card"><span>64 位理论地址空间</span><b>2<sup>64</sup> B = 16 EiB</b></div>
  </div>
  <div class="callout warn"><strong>关键：</strong>64 位不等于所有类型都翻倍。int 通常仍是 4 字节，double 仍是 8 字节；变化最明显的是指针和 size_t。</div>
</div>`,
      code: `#include <stdio.h>
#include <stddef.h>

int main(void) {
    printf("sizeof(void *) = %zu 字节\\n", sizeof(void *));
    printf("sizeof(size_t) = %zu 字节\\n", sizeof(size_t));
    printf("sizeof(long)   = %zu 字节\\n", sizeof(long));
    return 0;
}`,
      tips: [
        '32 位程序的指针通常是 4 字节，理论寻址 2^32 B = 4 GiB；64 位程序指针通常是 8 字节，理论寻址 2^64 B = 16 EiB。',
        '64 位系统上 int 通常仍是 4 字节，double 仍是 8 字节，不是所有类型都变成两倍。',
        '变化最明显的是指针、size_t；long 在 64 位 Windows 仍是 4 字节，在 64 位 Linux/macOS 通常是 8 字节。',
        '实际可用地址空间受操作系统限制：x86-64 常用 48 位虚拟地址，并不是真的能用满 2^64 字节。',
        '32 位系统理论 4 GiB，但实际单个进程往往只能用 2~3 GiB，因为系统和硬件也要占用地址空间。'
      ]
    },
    {
      id: 'storage-types',
      category: '存储与数据类型',
      title: 'C 语言各类型占几个字节？',
      tags: ['char', 'short', 'int', 'long', 'float', 'double', 'sizeof', '字节', '数据类型'],
      level: 3,
      desc: '常见平台上：char 1 字节、int 4 字节、float 4 字节、double 8 字节。但 C 标准只规定最小范围，最可靠的方法是 sizeof。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">先记结论</span>
    <h3>最常用的几个类型</h3>
  </div>
  <div class="type-quick">
    <div class="type-chip"><b>1</b><span>char</span></div>
    <div class="type-chip"><b>2</b><span>short</span></div>
    <div class="type-chip"><b>4</b><span>int</span></div>
    <div class="type-chip"><b>4</b><span>float</span></div>
    <div class="type-chip highlight"><b>8</b><span>double</span></div>
    <div class="type-chip"><b>4/8</b><span>指针</span></div>
  </div>
  <div class="size-table-wrap">
    <table class="size-table">
      <thead>
        <tr><th>类型</th><th>32 位</th><th>64 位 Windows</th><th>64 位 Linux / macOS</th><th>说明</th></tr>
      </thead>
      <tbody>
        <tr><td>char</td><td>1</td><td>1</td><td>1</td><td>字符 / 最小寻址单位</td></tr>
        <tr><td>short</td><td>2</td><td>2</td><td>2</td><td>短整型</td></tr>
        <tr><td>int</td><td>4</td><td>4</td><td>4</td><td>最常用的整型</td></tr>
        <tr><td>long</td><td>4</td><td>4</td><td>8</td><td>Windows 与 Linux 不同</td></tr>
        <tr><td>long long</td><td>8</td><td>8</td><td>8</td><td>至少 64 位</td></tr>
        <tr><td>float</td><td>4</td><td>4</td><td>4</td><td>单精度浮点</td></tr>
        <tr class="highlight"><td>double</td><td>8</td><td>8</td><td>8</td><td>双精度浮点</td></tr>
        <tr><td>long double</td><td>平台相关</td><td>8</td><td>16</td><td>MSVC 为 8，Linux x86-64 GCC 为 16</td></tr>
        <tr><td>void *</td><td>4</td><td>8</td><td>8</td><td>指针大小跟随位数</td></tr>
        <tr><td>size_t</td><td>4</td><td>8</td><td>8</td><td>sizeof 的返回类型</td></tr>
        <tr><td>_Bool / bool</td><td>1</td><td>1</td><td>1</td><td>通常占 1 字节</td></tr>
      </tbody>
    </table>
  </div>
  <p class="table-note">单位：字节（Byte）。不同编译器和平台可能不同，以程序实测为准。</p>
  <div class="callout"><strong>最重要的一句：</strong>C 标准只保证最小范围，不保证固定字节数；考试写“通常”时按上表，真正写代码时用 sizeof。</div>
</div>`,
      code: `#include <stdio.h>
#include <stddef.h>

int main(void) {
    printf("char        = %zu 字节\\n", sizeof(char));
    printf("short       = %zu 字节\\n", sizeof(short));
    printf("int         = %zu 字节\\n", sizeof(int));
    printf("long        = %zu 字节\\n", sizeof(long));
    printf("long long   = %zu 字节\\n", sizeof(long long));
    printf("float       = %zu 字节\\n", sizeof(float));
    printf("double      = %zu 字节\\n", sizeof(double));
    printf("long double = %zu 字节\\n", sizeof(long double));
    printf("void *      = %zu 字节\\n", sizeof(void *));
    printf("size_t      = %zu 字节\\n", sizeof(size_t));
    return 0;
}`,
      tips: [
        'sizeof 返回 size_t，输出时用 %zu，不要用 %d。',
        'char 永远是 1 字节（C 标准规定）；但 1 字节不一定是 8 位，绝大多数现代机器是 8 位。',
        'long 在 64 位 Windows 仍是 4 字节（LLP64），在 64 位 Linux/macOS 通常是 8 字节（LP64）。',
        '结构体大小可能大于成员大小之和，因为存在内存对齐填充；用 sizeof(struct X) 实测。'
      ]
    },
    {
      id: 'storage-double',
      category: '存储与数据类型',
      title: 'double 为什么是 8 字节？',
      tags: ['double', 'float', 'IEEE754', '字节', '精度', '浮点数'],
      level: 3,
      desc: '在现代通用计算机上，double 通常是 8 字节 = 64 位，采用 IEEE 754 双精度格式：1 位符号 + 11 位指数 + 52 位尾数。',
      visual: `<div class="visual-card">
  <div class="visual-head">
    <span class="mini-label">IEEE 754 binary64</span>
    <h3>double 的 64 位怎么分配？</h3>
  </div>
  <div class="double-layout">
    <div class="bit-block sign"><span>符号位</span><b>1 bit</b></div>
    <div class="bit-block exponent"><span>指数</span><b>11 bit</b></div>
    <div class="bit-block fraction"><span>尾数</span><b>52 bit</b></div>
  </div>
  <div class="double-stats">
    <div class="double-stat"><b>8</b><span>字节</span></div>
    <div class="double-stat"><b>64</b><span>位</span></div>
    <div class="double-stat"><b>15~17</b><span>有效十进制位</span></div>
    <div class="double-stat"><b>±1.8×10<sup>308</sup></b><span>数量级上限</span></div>
  </div>
  <div class="callout"><strong>顺带记住：</strong>float = 4 字节 = 32 位（1 + 8 + 23），double = 8 字节 = 64 位（1 + 11 + 52）。</div>
</div>`,
      code: `#include <stdio.h>
#include <float.h>

int main(void) {
    printf("sizeof(double) = %zu 字节\\n", sizeof(double));
    printf("double 位数   = %zu bit\\n", sizeof(double) * 8);
    printf("有效十进制位  = %d 位\\n", DBL_DIG);   // 通常为 15
    printf("最大值        = %e\\n", DBL_MAX);
    return 0;
}`,
      tips: [
        'double 8 字节 = 64 位；float 4 字节 = 32 位。这是现代通用计算机上最常见的结论。',
        'IEEE 754 double：1 位符号 + 11 位指数 + 52 位尾数，精度约 15~17 位十进制有效数字。',
        'double 也不能精确表示所有小数，例如 0.1；比较浮点数用 fabs(a - b) < 1e-6，不要直接用 ==。',
        'long double 的大小因平台而异：Windows MSVC 通常 8 字节，Linux x86-64 GCC 通常 16 字节。'
      ]
    },
  );
})();


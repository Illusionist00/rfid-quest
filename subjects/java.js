// ==================== Java 基础选择与判断题（来源：《Java选择判断题整理》） ====================
// 题型：judge（判断，answer: true/false）、choice（选择，answer: 正确选项下标数组，multi: 多选）
// doubt 字段：答案存在争议或题目本身有瑕疵，页面上会显示「⚠ 待核对」标记
(function () {
  const L = (id, short, subtitle, estMin, mantras) => ({ id, short, title: `第 ${id} 关：${short}`, subtitle, estMin, mantras });

  const levels = [
    L(1, "Java 基础入门", "JDK / JRE / JVM、javac 与 java 命令、三大平台", 6, [
      "JDK = JRE + 开发工具（javac、javadoc、jar…）；JRE = JVM + 核心类库，<strong>JRE 不含开发工具</strong>。",
      "编译用 <strong>javac</strong>（.java → .class），运行用 <strong>java</strong>；JVM 只能运行 <strong>.class</strong> 字节码。",
      "IDEA 调试：<strong>F7 进入</strong>方法内部（Step Into），<strong>F8 不进入</strong>（Step Over）。"
    ]),
    L(2, "基础语法", "进制、基本数据类型、运算符、三元表达式、switch / continue", 8, [
      "8 种基本类型：byte short int long float double char boolean；<strong>String 是引用类型</strong>。",
      "continue = 结束<strong>本次</strong>循环进入下一次；break = 跳出整个循环 / switch。",
      "int 相除取整：10 / 3 = 3；三元表达式「条件 ? 表达式1 : 表达式2」。"
    ]),
    L(3, "面向对象（上）", "类与对象、封装、this、static 代码块、访问控制", 8, [
      "面向对象三大特征：<strong>封装、继承、多态</strong>（不是重载）。",
      "this 代表「调用当前方法的对象」，<strong>不能出现在 static 方法中</strong>。",
      "static 代码块在<strong>类加载时</strong>执行，且只执行一次，早于 main 中的语句。"
    ]),
    L(4, "面向对象（下）", "继承、抽象类、接口、final、多态与类型转换、Object 类", 10, [
      "抽象类用 <strong>abstract</strong>，接口用 interface；没有方法体的方法叫<strong>抽象方法</strong>。",
      "Java 类<strong>单继承</strong>（一个直接父类），接口可多实现；接口变量默认 <strong>public static final</strong>。",
      "向上转型自动；new 出来的父类对象<strong>不能</strong>强转为子类（ClassCastException）。"
    ]),
    L(5, "异常处理", "Throwable 体系、try-catch-finally、throws、编译异常", 6, [
      "Throwable → <strong>Error</strong>（错误，程序无法处理）+ <strong>Exception</strong>（异常）。",
      "finally 最多一个、可省略，用于<strong>释放资源、关闭文件</strong>。",
      "编译时异常（非 RuntimeException）必须处理：<strong>try-catch 捕获</strong>或 <strong>throws 抛出</strong>。"
    ]),
    L(6, "String 与常用 API", "String / StringBuffer、equals 与 ==、Math、Pattern、Calendar", 7, [
      "String <strong>不可变</strong>；StringBuffer / StringBuilder 可变。",
      "== 比较<strong>地址</strong>，String.equals() 比较<strong>内容</strong>。",
      "substring(begin, end) <strong>含头不含尾</strong>；Math.round() 返回 <strong>long / int</strong>。"
    ]),
    L(7, "集合", "Collection / Map、List / Set 特点、ArrayList、HashMap、Iterator", 7, [
      "单列 Collection（List 有序可重复、Set 无序不重复）；双列 Map 存<strong>键值对</strong>。",
      "ArrayList 底层数组：<strong>查询快、增删慢</strong>，索引从 <strong>0</strong> 开始。",
      "Iterator：hasNext() 判断、next() 取元素；增强 for 中给变量赋值<strong>不会改变</strong>数组。"
    ]),
    L(8, "IO 流", "字节流 / 字符流、缓冲区、转换流、File 类", 7, [
      "字节流顶级父类：<strong>InputStream（输入）/ OutputStream（输出）</strong>；字符流：Reader / Writer。",
      "read() 读到流末尾返回 <strong>-1</strong>；缓冲区一次读写多个字节，<strong>效率更高</strong>。",
      "转换流：InputStreamReader（字节→字符）、OutputStreamWriter（字符→字节）。"
    ]),
    L(9, "JDBC", "DriverManager / Connection / Statement / PreparedStatement / ResultSet", 8, [
      "Connection.createStatement() 得 Statement；prepareStatement(sql) 得<strong>预编译</strong>的 PreparedStatement。",
      "executeQuery() 查询返回 ResultSet；可能返回多个结果的是 <strong>execute()</strong>。",
      "ResultSet 初始游标在<strong>第一行之前</strong>，next() 下移一行；MySQL URL：<strong>jdbc:mysql://host:port/db</strong>。"
    ]),
    L(10, "多线程", "线程创建、前台/后台线程、生命周期、同步、调度与死锁", 8, [
      "创建线程：继承 Thread / 实现 <strong>Runnable</strong>（避免单继承局限，更常用）。",
      "start() 后进入<strong>就绪</strong>状态；阻塞结束后也回到<strong>就绪</strong>；死亡后不能再 start()。",
      "JVM 默认<strong>抢占式</strong>调度；synchronized 修饰的代码块 = 同步代码块。"
    ]),
    L(11, "网络编程", "IP 与端口、TCP 三次握手、UDP、Socket / ServerSocket / DatagramPacket", 7, [
      "IPv4 每字节 0～255；端口号 <strong>2 字节</strong>（0～65535）。",
      "TCP 面向连接（<strong>三次握手</strong>）：ServerSocket.accept() 接收客户端请求。",
      "UDP 无连接：DatagramPacket <strong>打包数据</strong>，DatagramSocket.<strong>receive()</strong> 接收、send() 发送。"
    ])
  ];

  // 小工具：判断题 / 选择题构造
  const J = (lv, n, stem, answer, explain, extra) => Object.assign({
    id: `JV${lv}-J${n}`, level: lv, type: "judge", num: `判断 ${n}`, src: `第 ${lv} 章 · 判断 ${n}`, stem, answer, explain
  }, extra || {});
  const C = (lv, n, stem, options, answer, explain, extra) => Object.assign({
    id: `JV${lv}-C${n}`, level: lv, type: "choice", num: `选择 ${n}`, src: `第 ${lv} 章 · 选择 ${n}`, stem, options, answer, explain,
    multi: answer.length > 1
  }, extra || {});

  const questions = [
    // ===== 一、Java 基础入门 =====
    J(1, 1, "JRE 中包含了 Java 基本类库、JVM 和开发工具。", false, "JRE = JVM + 核心类库，<strong>不包含开发工具</strong>；开发工具（javac 等）在 JDK 中。"),
    J(1, 2, "编译 Java 程序需要使用 java 命令。", false, "编译用 <strong>javac</strong> 命令，java 命令用于运行。"),
    J(1, 3, "IDEA 开发工具 Debug 模式下不进入函数内部的单步调试快捷键是 F7。", false, "F7 是 Step Into（进入函数内部）；<strong>不进入函数内部的是 F8</strong>（Step Over）。"),
    J(1, 4, "JDK 8 以后可以不用配置 CLASSPATH 环境变量。", true, "新版本 JDK 默认会在当前目录查找类，一般无需再配置 CLASSPATH。"),
    J(1, 5, "Java 语言有三种技术平台，分别是 Java SE、Java ME、Java EE。", true, "SE 标准版、ME 小型版（嵌入式）、EE 企业版。"),
    C(1, 1, "Java 属于（）。", ["机器语言", "汇编语言", "高级语言", "以上都不对"], [2], "Java 是面向对象的<strong>高级语言</strong>。"),
    C(1, 2, "Java 语言的特点有（）（多选）。", ["简单", "面向对象", "跨平台性", "支持多线程"], [0, 1, 2, 3], "四个都是 Java 的特点（另外还有安全、健壮、分布式等）。"),
    C(1, 3, "在 JDK 的 bin 文件夹下有许多 .exe 可执行文件，其中 java.exe 命令的作用是（）。", ["Java 文档制作工具", "Java 解释器", "Java 编译器", "Java 启动器"], [1], "教材中 java.exe 被称为 <strong>Java 解释器 / 运行工具</strong>（javac.exe 是编译器，javadoc.exe 是文档工具）。", { doubt: "官方文档把 java.exe 称作 “application launcher（启动器）”，D 也说得通；按教材常规答案取 B。" }),
    C(1, 4, "以下选项中，（）属于 JDK 工具。（多选）", ["Java 编译器", "Java 文档生成工具", "Java 运行工具", "Java 打包工具"], [0, 1, 2, 3], "javac（编译）、javadoc（文档）、java（运行）、jar（打包）都是 JDK 自带工具。"),
    C(1, 5, "下面 4 种类型的文件中（）可以在 Java 虚拟机中运行。", [".java", ".jre", ".exe", ".class"], [3], "JVM 执行的是编译后的 <strong>.class 字节码</strong>文件。"),

    // ===== 二、基础语法 =====
    J(2, 1, "二进制是由数字 0 和 1 组成的数字序列。", true, "二进制只有 0 和 1 两个数码，逢二进一。"),
    J(2, 2, "continue 语句只用于循环中，它的作用是跳出循环。", false, "continue 只<strong>结束本次循环</strong>、继续下一次；跳出整个循环的是 break。"),
    J(2, 3, "三元运算符的语法格式为“判断条件 ? 表达式 1 : 表达式 2”。", true, "条件为 true 取表达式 1，否则取表达式 2。"),
    J(2, 4, "在 switch 语句中，每个 case 关键字后面必须有 break。", false, "break 可以省略，省略后会发生 case <strong>穿透</strong>。"),
    J(2, 5, "若 x = 5，则表达式 (x + 5) / 3 的值是 3。", true, "10 / 3 是整数除法，结果为 <strong>3</strong>。"),
    C(2, 1, "下列类的定义格式中正确的是（）（多选）。", ["修饰符 class 类名{程序代码}", "修饰符 类名 class {程序代码}", "class 类名{程序代码}", "类名 class {程序代码}"], [0, 2], "class 关键字必须写在类名<strong>前面</strong>，修饰符可省略。"),
    C(2, 2, "下列选项中，不属于基本数据类型的是（）。", ["string", "short", "boolean", "char"], [0], "String 是<strong>引用类型</strong>（且 Java 区分大小写，没有 string 这个基本类型）。"),
    C(2, 3, "下列选项中，比较运算符的使用正确的选项是（）（多选）。", ["4 != 3 结果为 false", "4 == 3 结果为 false", "4 <= 3 结果为 true", "4 >= 3 结果为 true"], [1, 3], "4 != 3 为 true，4 <= 3 为 false，所以只有 B、D 正确。"),
    C(2, 4, "阅读下面的代码，上述程序运行结束时，输出结果是（）。", ["false false true false", "false false true true", "false true true false", "true false false true"], [2],
      "a=3, b=6：a==b → false；a&lt;b → true；a!=b → true；a&gt;=b → false。",
      { code: `class Test{
    public static void main(String[] args) {
        int a = 3;
        int b = 6;
        System.out.println(a == b);
        System.out.println(a < b);
        System.out.println(a != b);
        System.out.println(a >= b);
    }
}` }),
    C(2, 5, "假设 int x = 2，三元表达式 x > 0 ? x + 1 : 5 的结果为（）。", ["0", "2", "3", "5"], [2], "x &gt; 0 成立，取 x + 1 = <strong>3</strong>。"),

    // ===== 三、面向对象（上） =====
    J(3, 1, "在成员方法中出现的 this 关键字代表的是调用这个方法的对象。", true, "谁调用这个方法，this 就指向谁。"),
    J(3, 2, "封装就是隐藏对象的属性和实现细节，仅对外提供公有的方法。", true, "封装：属性私有化（private），通过公有 getter / setter 访问。"),
    J(3, 3, "面向对象的特点主要可以概括为封装性、继承性和重载性。", false, "三大特征是封装、继承、<strong>多态</strong>，不是重载。"),
    J(3, 4, "定义在类中的变量叫成员变量，定义在方法中的变量叫局部变量。", true, "成员变量有默认值，局部变量必须先赋值再使用。"),
    J(3, 5, "构造方法的名称必须和类名保持一致。", true, "构造方法名与类名相同，且没有返回值类型。"),
    C(3, 1, "下列关于 this 关键字的说法中，错误的是（）。", ["this 关键字可以解决成员变量与局部变量重名的问题", "this 关键字出现在成员方法中，代表的是调用这个方法的对象", "this 关键字可以出现在任何方法中", "this 关键字相当于一个引用，可以通过它调用成员方法与属性"], [2], "this <strong>不能出现在 static 静态方法</strong>中，因为静态方法不依赖对象。"),
    C(3, 2, "阅读下列程序，程序运行结果是（）。", ["HelloWorld", "WorldHello", "Hello", "World"], [1],
      "静态代码块在<strong>类加载时</strong>先执行，输出 World；之后 main 输出 Hello；new Test() 时静态块不会再执行。",
      { code: `class Test {
    private static String name;
    static {
        name = "World";
        System.out.print(name);
    }
    public static void main(String[] args) {
        System.out.print("Hello");
        Test test = new Test();
    }
}` }),
    C(3, 3, "对于声明为 private、protected 及 public 的类成员，在类外部（）。", ["只能访问声明为 public 的类成员", "只能访问声明为 protected 和 public 的类成员", "都可以访问", "都不能访问"], [0], "在一般的「类外部」（不同包、非子类）只能访问 <strong>public</strong> 成员。", { doubt: "若在同一个包或子类中，protected 成员也能访问（对应 B）；按教材常规答案取 A。" }),
    C(3, 4, "阅读下列程序，下列选项中描述正确的是（）。", ["输出 1 个 hello", "输出 2 个 hello 后会抛出异常", "输出 3 个 hello 后会抛出异常", "不会输出 hello，直接抛出异常"], [1],
      "p2.say() 和 p1.say() 各输出一次 hello；p2 = null 后再调用 p2.say() 抛出 <strong>NullPointerException</strong>。",
      { code: `class Person{
    void say(){
        System.out.println("hello");
    }
}
class Example{
    public static void main(String[] args) {
        Person p2 = new Person();
        Person p1 = new Person();
        p2.say();
        p1.say();
        p2 = null;
        p2.say();
    }
}` }),
    C(3, 5, "下列类定义中不正确的是（）。", ["class X { … }", "class X extends Y { … }", "static class X implements Y1, Y2 { … }", "public class X extends Applet { … }"], [2], "<strong>static 不能修饰顶级（外部）类</strong>，只能修饰内部类。"),

    // ===== 四、面向对象（下） =====
    J(4, 1, "定义一个抽象类的关键字是 interface。", false, "抽象类用 <strong>abstract</strong> 定义；interface 用于定义接口。"),
    J(4, 2, "父类的引用指向自己子类的对象是多态的一种体现形式。", true, "例如 Animal a = new Dog(); 就是多态。"),
    J(4, 3, "Java 中一个类最多可以有一个直接父类。", true, "Java 类只支持<strong>单继承</strong>。"),
    J(4, 4, "接口中定义的变量默认是 public static final 型，且必须赋初值。", true, "接口中的变量都是常量，必须在定义时初始化。"),
    J(4, 5, "final 修饰的局部变量只能被赋值一次。", true, "final 变量一旦赋值就不能再修改。"),
    J(4, 6, "在定义方法时不写方法体，这种不包含方法体的方法为静态方法。", false, "不包含方法体的方法是<strong>抽象方法</strong>（abstract）。"),
    J(4, 7, "Java 中的 instanceof 关键字可以判断一个对象是否为某个类（或接口）的实例。", true, "格式：对象 instanceof 类名 / 接口名，结果为 boolean。"),
    C(4, 1, "下面程序运行的结果是（）。", ["产生编译错误", "可以编译运行，并输出结果 AB", "可以编译运行，但没有输出", "编译没有错误，但会产生运行时异常"], [0],
      "按题目原样，<strong>void test() 写在了 class A 的外面</strong>，方法不能脱离类单独定义，所以产生编译错误。（若 test() 放在 class A 内部，则输出 AB。）",
      { code: `public class A {
    public static void main(String[] args) {
        B b = new B();
        b.test();
    }
}
void test() {
    System.out.print("A");
}
class B extends A {
    void test() {
        super.test();
        System.out.print("B");
    }
}` }),
    C(4, 2, "下列关于继承的描述中错误的是（）。", ["Java 中一个类只能有一个直接父类", "多个类可以继承一个父类", "Java 中，C 类继承 B 类，B 类又继承 A 类，这时，C 类也可称作 A 类的子类", "Java 是支持多继承的"], [3], "Java 类<strong>不支持多继承</strong>（接口可以多实现）。"),
    C(4, 3, "下列关于对象的类型转换的描述中错误的是（）。", ["对象的类型转换可通过自动转换或强制转换进行", "无继承关系的两个类的对象之间试图转换时会出现编译错误", "由 new 语句创建的父类对象可以强制转换为子类对象", "子类对象转换为父类类型后，父类对象不能调用子类的特有方法"], [2], "new 出来的父类对象强转为子类会抛出 <strong>ClassCastException</strong>。"),
    C(4, 4, "下列关于接口的说法中错误的是（）。", ["接口中定义的方法默认使用 public abstract 修饰", "接口中的变量默认使用 public static final 修饰", "接口中的所有方法都是抽象方法", "接口中定义的变量可以被修改"], [3], "接口变量是 public static final <strong>常量</strong>，不能修改。", { doubt: "严格来说 JDK 8 起接口可以有 default / static 方法，C 也不完全正确；单选按教材取 D。" }),
    C(4, 5, "阅读下面的代码，返回值为 true 的是（）。", ["dog1.equals(dog2)", "s1.equals(s2)", "s3.equals(s4)", "dog1 == dog2"], [2],
      "Dog 没有重写 equals / toString：A 比较地址为 false；B 两个 “Dog@哈希值” 字符串不同为 false；C 字符串内容相同为 <strong>true</strong>；D 两个不同对象为 false。",
      { code: `class Dog {
    public String name;
    Dog(String name) {
        this.name = name;
    }
}
public class Demo1 {
    public static void main(String[] args) {
        Dog dog1 = new Dog("xiaohuang");
        Dog dog2 = new Dog("xiaohuang");
        String s1 = dog1.toString();
        String s2 = dog2.toString();
        String s3 = "xiaohuang";
        String s4 = "xiaohuang";
    }
}` }),

    // ===== 五、异常处理 =====
    J(5, 1, "Throwable 有两个直接子类——Error 和 Exception，其中 Error 代表程序中产生的异常，Exception 代表程序中产生的错误。", false, "说反了：<strong>Error 代表错误</strong>，<strong>Exception 代表异常</strong>。"),
    J(5, 2, "Java 中的异常类都继承自 java.lang.Throwable 类。", true, "Throwable 是所有异常和错误的父类。"),
    J(5, 3, "在处理异常时，try 语句块中存放可能发生异常的语句。", true, "try 放可能出错的代码，catch 处理异常。"),
    J(5, 4, "在一个异常处理中，finally 语句块只能有一个，也可以没有。", true, "finally 可选，最多一个。"),
    J(5, 5, "在 Java 语言中如果发生异常，但没有捕获异常的代码，程序会正常执行。", false, "未捕获的异常会导致程序<strong>终止</strong>并打印异常信息。"),
    C(5, 1, "在异常处理时，释放资源、关闭文件等操作由（）语句完成。", ["try", "catch", "finally", "throw"], [2], "finally 中的代码无论是否发生异常都会执行，适合释放资源。"),
    C(5, 2, "（）类是所有异常类的父类。", ["Throwable", "Error", "Exception", "RuntimeException"], [0], "Throwable 是 Error 和 Exception 的共同父类。"),
    C(5, 3, "下列异常声明中正确的是（）。", ["public void throws IOExceptionfun(){}", "public void fun throws IOException(){}", "public void fun() throws IOException{}", "public void fun() throws IOException, throws SQLException{}"], [2], "throws 写在参数列表<strong>之后</strong>；多个异常用逗号分隔，只写一个 throws。"),
    C(5, 4, "以下关于编译异常的说法中正确的是（）。", ["编译异常就是指 Exception 类及其子类", "编译异常如果产生，可以不用处理", "编译异常如果产生，就必须处理，要么捕获，要么抛出", "编译异常指的就是 Error"], [2], "编译异常是 Exception 中<strong>除 RuntimeException 以外</strong>的异常，必须 try-catch 或 throws。"),
    C(5, 5, "阅读下面的代码，下面程序的运行结果是（）。", ["输出 0", "输出 1", "输出 0.5", "编译失败"], [0],
      "div(1, 2) 是整数除法，1 / 2 = <strong>0</strong>，没有异常，最终输出 0。",
      { code: `int x = div(1, 2);
try{
}catch(Exception e) {
    System.out.println(e);
}
System.out.println(x);
public static int div(int a, int b) {
    return a / b;
}` }),

    // ===== 六、String 与常用 API =====
    J(6, 1, "String 对象和 StringBuffer 对象都是字符串变量，创建后都可以修改。", false, "String 是<strong>不可变</strong>的；StringBuffer 才可以修改。"),
    J(6, 2, "Math.round(double d) 方法的作用是将一个数四舍五入并返回一个 double 类型的。", false, "Math.round(double) 返回 <strong>long</strong> 类型。"),
    J(6, 3, "Pattern 用于创建一个正则表达式，也可以说创建一个匹配模式，它的构造方法是私有的，不可以直接创建正则表达式。", true, "Pattern 不能 new，需要通过 <strong>Pattern.compile(regex)</strong> 创建。"),
    J(6, 4, "Calendar 类是一个抽象类，不可以被实例化。", true, "通过 <strong>Calendar.getInstance()</strong> 获取对象。"),
    J(6, 5, "String 类的 equals() 方法和 == 的作用是一样的。", false, "equals() 比较<strong>内容</strong>，== 比较<strong>地址</strong>。"),
    C(6, 1, "以下 String 类的方法中，（）会返回指定字符 ch 在字符串中最后一次出现位置的索引。", ["int indexOf(int ch)", "int lastIndexOf(int ch)", "int indexOf(String str)", "int lastIndexOf(String str)"], [1], "last = 最后一次；参数是字符 ch 用 lastIndexOf(int ch)。"),
    C(6, 2, `String s = "itcast"，则 s.substring(3, 4) 返回的字符串是（）。`, ["ca", "c", "a", "as"], [2], "索引：i0 t1 c2 a3 s4 t5；substring(3, 4) 含头不含尾，只取索引 3 → <strong>a</strong>。"),
    C(6, 3, "下列选项中，可以正确实现 String 初始化的是（）。", [`String str = "abc";`, "String str = 'abc';", "String str = abc;", "String str = 0;"], [0], "字符串要用<strong>双引号</strong>；单引号只能表示单个 char。"),
    C(6, 4, "阅读下面的程序片段，对于上面定义的变量，以下表达式的值为 true 的是（）。", ["str1 == str2;", "str1.equals(str2);", "str1 == str3;", "以上都不对"], [1],
      "两个 new 出来的对象地址不同，A 为 false；equals 比较内容，B 为 <strong>true</strong>；C 类型不兼容，编译报错。",
      { code: `String str1 = new String("java");
String str2 = new String("java");
StringBuffer str3 = new StringBuffer("java");` }),
    C(6, 5, "阅读下面的程序，程序正确的输出结果是（）。", ["ab", "aqb", "aqbaq", "aqaqb"], [0],
      "String 不可变，show() 里只是让形参指向了新字符串，<strong>main 中的 s1、s2 没变</strong>，输出 ab。",
      { code: `class StringDemo {
    public static void main(String[] args) {
        String s1 = "a";
        String s2 = "b";
        show(s1, s2);
        System.out.println(s1 + s2);
    }
    public static void show(String s1, String s2) {
        s1 = s1 + "q";
        s2 = s2 + s1;
    }
}` }),

    // ===== 七、集合 =====
    J(7, 1, "Set 集合是通过键值对的方式来存储对象的。", false, "以键值对存储的是 <strong>Map</strong>；Set 是单列集合。"),
    J(7, 2, "ArrayList 集合查询元素的速度很快，但是增删改效率较低。", true, "ArrayList 底层是数组，按索引查询快，插入删除需要移动元素所以慢。"),
    J(7, 3, "Set 接口主要有两个实现类，分别是 HashSet 和 TreeSet。", true, "HashSet（哈希表）和 TreeSet（红黑树，可排序）。"),
    J(7, 4, "使用 Collections 工具类中的 sort() 方法可以对 List 集合进行排序。", true, "Collections.sort(list)。"),
    J(7, 5, "java.util.TreeMap 底层结构是红黑树（二叉树），以此保证存储数据的键的唯一性。", true, "TreeMap 基于红黑树，键唯一且有序。"),
    C(7, 1, "下列关于集合的描述中，错误的是（）。", ["集合按照存储结构可以分为单列集合 Collection 和双列集合 Map", "List 集合的特点是元素有序并且可重复", "Set 集合的特点是元素无序并且不可重复", "集合存储的对象必须是基本数据类型"], [3], "集合只能存<strong>引用类型</strong>（基本类型会自动装箱）。"),
    C(7, 2, "下列关于 ArrayList 的描述中，错误的是（）。", ["ArrayList 集合可以看作一个长度可变的数组", "ArrayList 集合不适合做大量的增删操作", "ArrayList 集合查找元素非常便捷", "ArrayList 集合中元素的索引从 1 开始"], [3], "索引从 <strong>0</strong> 开始。"),
    C(7, 3, "下面关于 java.util.HashMap 类中的方法描述错误的是（）。", ["containsKey(Object key) 表示如果此映射包含指定的键则返回 true", "remove(Object key) 表示从此映射中移除指定键的映射关系（如果存在）", "values() 表示返回此映射包含的键的 Collection 视图", "size() 表示返回此映射中的键值映射关系数"], [2], "values() 返回的是<strong>值</strong>的 Collection；返回键的是 keySet()。"),
    C(7, 4, "使用 Iterator 时，判断是否存在下一个元素可以使用（）方法。", ["hasNext()", "hash()", "hasPrevious()", "next()"], [0], "hasNext() 判断，next() 取出元素。"),
    C(7, 5, "阅读下面的代码，程序的运行结果是（）。", ["Tom,Jerry", "Tom,Jerry,Tuffy", "Tom,Jerry,Donald", "以上都不对"], [2],
      "增强 for 中的 str 只是临时变量，给它赋值<strong>不会修改数组元素</strong>。",
      { code: `public class Example {
    public static void main(String[] args) {
        String[] strs = {"Tom", "Jerry", "Donald"};
        for (String str : strs) {
            str = "Tuffy";
        }
        System.out.println(strs[0] + "," + strs[1] + "," + strs[2]);
    }
}` }),

    // ===== 八、IO 流 =====
    J(8, 1, "转换流实现了字节流和字符流的互相转换。", true, "InputStreamReader：字节→字符；OutputStreamWriter：字符→字节。"),
    J(8, 2, "字节流只能用来读写二进制文件。", false, "字节流可以读写<strong>任意类型</strong>文件，包括文本文件。"),
    J(8, 3, "JDK 提供了两个抽象类——InputStream 和 OutputStream，它们是字节流的顶级父类，所有的字节输入流都继承 OutputStream，所有的字节输出流都继承 InputStream。", false, "说反了：字节<strong>输入</strong>流继承 InputStream，字节<strong>输出</strong>流继承 OutputStream。"),
    J(8, 4, "FileOutputStream 是操作文件的字节输出流，专门用于把数据写入文件。", true, "FileOutputStream 把字节写入文件。"),
    J(8, 5, "使用字节流缓冲区读取数据比逐字节读取数据的操作效率更低。", false, "缓冲区一次读取多个字节，效率<strong>更高</strong>。"),
    C(8, 1, "下面关于字节流缓冲区的说法中错误的是（）。", ["使用字节流缓冲区读写文件是逐字节读写", "使用字节流缓冲区读写文件时，可以一次读取多个字节的数据", "使用字节流缓冲区读写文件，可以大大提高文件的读写操作效率", "字节流缓冲区就是一块内存，用于暂时存放输入输出的数据"], [0], "使用缓冲区是<strong>一次读写多个字节</strong>，不是逐字节。"),
    C(8, 2, "阅读下面的程序，应将下列选项中的（）填写在代码中的横线处。", ["read()", "close()", "skip()", "available()"], [0],
      "in.read() 每次读取一个字节，读到末尾返回 -1，与循环中的判断对应。",
      { code: `import java.io.*;
public class Example {
    public static void main(String[] args) throws Exception {
        FileInputStream in = new FileInputStream("itcast.txt");
        int b = 0;
        while (true) {
            b = in.______;
            if (b == -1) {
                break;
            }
            System.out.println(b);
        }
        in.close();
    }
}` }),
    C(8, 3, "FileWriter 类中的 read() 方法读取到流末尾的返回值是（）。", ["0", "-1", "1", "无返回值"], [1], "IO 流的 read() 方法读到流末尾统一返回 <strong>-1</strong>。", { doubt: "题目有瑕疵：FileWriter 是输出流，本身没有 read() 方法，应为 FileReader；按题意取 B（-1）。" }),
    C(8, 4, "在程序开发中，经常需要对文本文件的内容进行读取。如果想从文件中直接读取字符，可以使用字符输入流（）。", ["Reader", "Writer", "FileReader", "FileWriter"], [2], "FileReader 是从文件读取字符的字符输入流（Reader 是抽象类）。"),
    C(8, 5, "File 类提供了一系列方法，用于操作其内部封装的路径指向的文件或者目录。当 File 对象对应的文件不存在时，使用（）方法将新建的 File 对象指向新文件。", ["String getAbsolutePath()", "boolean canRead()", "boolean createNewFile()", "boolean exists()"], [2], "createNewFile()：文件不存在时创建新文件。"),

    // ===== 九、JDBC =====
    J(9, 1, "应用程序可以直接与不同的数据库进行连接，而不需要依赖于底层数据库驱动程序。", false, "JDBC 必须<strong>依赖数据库驱动</strong>才能连接数据库。"),
    J(9, 2, "在 Statement 接口中，能够执行给定的 SQL 语句并且可能返回多个结果的方法是 executeQuery() 方法。", false, "可能返回多个结果的是 <strong>execute()</strong>；executeQuery() 只返回一个 ResultSet。"),
    J(9, 3, "PreparedStatement 接口是 Statement 的子接口，用于执行预编译的 SQL 语句。", true, "PreparedStatement 支持 ? 占位符，可防止 SQL 注入。"),
    J(9, 4, "Connection 接口中用于创建一个 Statement 对象以调用数据库查询的方法是 createStatement() 方法。", true, "conn.createStatement()。"),
    J(9, 5, "能够将游标从当前位置向下移一行的方法是 last() 方法。", false, "向下移一行是 <strong>next()</strong>；last() 移到最后一行。"),
    C(9, 1, "用于将参数化的 SQL 语句发送到数据库的方法是（）。", ["prepareCall(String sql)", "prepareStatement(String sql)", "registerDriver(Driver driver)", "createStatement()"], [1], "prepareStatement(sql) 创建带参数的预编译语句对象。"),
    C(9, 2, "下面关于 ResultSet 中游标指向的描述中正确的是（）。", ["ResultSet 对象初始化时，游标在表格的第一行", "ResultSet 对象初始化时，游标在表格的第一行之前", "ResultSet 对象初始化时，游标在表格的最后一行之前", "ResultSet 对象初始化时，游标在表格的最后一行"], [1], "初始游标在<strong>第一行之前</strong>，第一次调用 next() 才指向第一行。"),
    C(9, 3, "下列选项中，能够实现预编译的是（）。", ["Statement", "Connection", "PreparedStatement", "DriverManager"], [2], "Prepared = 预编译。"),
    C(9, 4, "创建 Statement 对象的作用是（）。", ["连接数据库", "声明数据库", "执行 SQL 语句", "保存查询结果"], [2], "Statement 用于<strong>执行 SQL 语句</strong>；连接数据库靠 Connection，保存结果靠 ResultSet。"),
    C(9, 5, "下面关于 MySQL 数据库连接的 url 拼写格式中正确的是（）。", ["jdbc:mysql://hostname:port/database", "jdbc:mysql:@hostname:port/database", "jdbc:mysql://@hostname:port? database", "jdbc:mysql://hostname:port? database"], [0], "格式：jdbc:mysql://主机名:端口/数据库名。"),
    C(9, 6, "下列选项中有关 ResultSet 说法错误的是（）（多选）。", ["ResultSet 是结果集对象，如果 JDBC 执行查询语句没有获得数据，那么 ResultSet 对象的值是 null", "判断 ResultSet 中是否存在查询结果，可以调用它的 next() 方法", "Connection 对象关闭后，ResultSet 仍然可以使用", "ResultSet 有一个记录指针，它指向的数据行叫作当前数据行，初始状态下记录指针指向第一条记录"], [0, 2, 3],
      "A：查不到数据时返回的是<strong>空结果集</strong>，不是 null；C：Connection 关闭后 ResultSet <strong>不能再用</strong>；D：初始指针在<strong>第一条记录之前</strong>。只有 B 正确。"),

    // ===== 十、多线程 =====
    J(10, 1, "对 Java 程序来说，只要还有一个前台线程在运行，这个进程就不会结束。", true, "所有前台线程结束后进程才结束（后台线程不影响）。"),
    J(10, 2, "使用 synchronized 关键字修饰的代码块被称作同步代码块。", true, "synchronized(锁对象){ … }。"),
    J(10, 3, "操作系统中的每个进程中都至少存在一个线程。", true, "进程至少包含一个线程（如主线程）。"),
    J(10, 4, "线程结束等待或者阻塞状态后，会进入运行状态。", false, "结束阻塞后先进入<strong>就绪</strong>状态，等待 CPU 调度后才运行。"),
    J(10, 5, "当调用一个正在运行的线程的 stop() 方法时，该线程便会进入休眠状态。", false, "stop() 会使线程<strong>终止（死亡）</strong>；进入休眠用 sleep()。"),
    C(10, 1, "下列有关线程的创建方式的说法中错误的是（）。", ["通过继承 Thread 类与实现 Runnable 接口都可以创建多线程程序", "实现 Runnable 接口相对于继承 Thread 类来说，可以避免由于 Java 的单继承带来的局限性", "通过继承 Thread 类与实现 Runnable 接口这两种方式创建多线程没有区别", "大部分多线程应用采用实现 Runnable 接口方式创建"], [2], "两种方式<strong>有区别</strong>：实现 Runnable 可避免单继承局限，并便于多个线程共享资源。"),
    C(10, 2, "（）不会导致线程暂停运行。", ["等待", "阻塞", "休眠", "挂起及由于 I/O 操作而阻塞"], [1], "按题库给定答案取 B。", { doubt: "题目本身有歧义：等待、阻塞、休眠、挂起在常规定义下都会让线程暂停。这里暂按常见题库答案取 B，请对照老师给的答案核对。" }),
    C(10, 3, "以下关于计算机中线程调度模型的说法中错误的是（）。", ["在计算机中，线程调度有两种模型，分别是分时调度模型和抢占式调度模型", "Java 虚拟机默认采用分时调度模型", "分时调度模型是指让所有的线程轮流获得 CPU 的使用权", "抢占式调度模型是指让可运行池中优先级高的线程优先占用 CPU"], [1], "JVM 默认采用<strong>抢占式</strong>调度模型。"),
    C(10, 4, "以下关于解决 Java 多线程死锁的方法说法中错误的是（）。", ["避免存在一个进程等待序列 {P₁, P₂, …, Pₙ}，其中 P₁ 等待 P₂ 占有的某一资源，P₂ 等待 P₃ 占有的某一资源……Pₙ 等待 P₁ 占有的某一资源，可以避免死锁", "打破互斥条件，即允许进程同时访问某些资源，可以预防死锁。但是，有的资源是不允许被同时访问的，所以这种办法并无实用价值", "打破不可抢占条件，即允许进程强行从占有者那里夺取某些资源。具体地说，当一个进程已占有了某些资源，它又申请新的资源，但不能立即被满足时，它必须释放其占有的全部资源，以后再重新申请。它释放的资源可以分配给其他进程。这样可以避免死锁", "使用打破循环等待条件（避免一个线程等待其他线程，后者又在等待前者）的方法不能避免线程死锁"], [3], "打破循环等待条件<strong>可以</strong>避免死锁，D 说「不能」是错的。"),
    C(10, 5, "对于线程的生命周期，下面 4 种说法中正确的是（）。", ["调用了线程的 start() 方法，该线程就进入运行状态", "线程的 run() 方法运行结束或被未捕获的 InterruptedException 等异常终结，则该线程进入死亡状态", "线程进入死亡状态，但是该线程对象仍然是一个 Thread 对象，在没有被垃圾回收器回收之前仍可以像引用其他对象一样引用它", "线程进入死亡状态后，调用它的 start() 方法仍然可以重新启动它"], [1, 2],
      "A：start() 后进入<strong>就绪</strong>状态而非运行状态；D：死亡的线程不能再次 start()（会抛 IllegalThreadStateException）。B、C 正确。",
      { doubt: "原题没标「多选」，但 B、C 都是对的，这里按多选 BC 处理。如果老师给的是单选答案，请告诉我。" }),

    // ===== 十一、网络编程 =====
    J(11, 1, "DatagramSocket 类中提供了 accept() 方法，用于接收数据报包。", false, "DatagramSocket 用 <strong>receive()</strong> 接收数据报；accept() 是 ServerSocket 的方法。"),
    J(11, 2, "端口号是由 4 字节的二进制数来表示的。", false, "端口号用 <strong>2 字节</strong>（16 位）表示，范围 0～65535。"),
    J(11, 3, "TCP 协议是面向连接的通信协议，每次连接的创建都需要经过三次握手。", true, "TCP 建立连接需要三次握手。"),
    J(11, 4, "在创建发送端 DatagramPacket 对象时，需要指定发送端的目的 IP 地址和端口号。", true, "发送端的数据包要写明目标 IP 和端口。"),
    J(11, 5, "java.net 包中的 DatagramPacket 类用于封装 UDP 通信中发送或者接收的数据。", true, "DatagramPacket = 数据包（集装箱），DatagramSocket = 码头。"),
    C(11, 1, "下列关于 Socket 类的描述中错误的是（）。", ["Socket 类中定义的 getInputStream() 方法用于返回 Socket 的输入流对象", "Socket 类中定义的 getOutputStream() 方法用于返回 Socket 的输出流对象", "Socket 类中定义的 getLocalAddress() 方法用于获取 Socket 对象绑定的本地 IP 地址", "Socket 类中定义的 close() 方法用于关闭输入输出流对象"], [3], "Socket.close() 用于<strong>关闭 Socket 连接</strong>（同时会关闭流），不只是关闭流。"),
    C(11, 2, "下列 ServerSocket 类的方法中用于接收来自客户端的请求的方法是（）。", ["accept()", "getOutputStream()", "receive()", "get()"], [0], "ServerSocket.accept() 阻塞等待客户端连接。"),
    C(11, 3, "下列关于 UDP 的特点的描述中错误的是（）。", ["在 UDP 中，数据的发送端和接收端不建立逻辑连接", "UDP 消耗资源小，通信效率高，通常用于音频、视频和普通数据的传输", "UDP 在传输数据时不能保证数据的完整性，因此在传输重要数据时不建议使用 UDP", "在 UDP 连接中，必须要明确客户端与服务器端"], [3], "UDP 是<strong>无连接</strong>的，不区分客户端和服务器端；必须明确客户端与服务器端的是 TCP。"),
    C(11, 4, "使用 UDP 通信时，需要使用（）类把要发送的数据打包。", ["Socket", "DatagramSocket", "DatagramPacket", "ServerSocket"], [2], "DatagramPacket 负责打包数据。"),
    C(11, 5, "下面关于 IP 地址的描述中错误的是（）。", ["IP 地址可以唯一标识一台计算机", "IP 地址目前的两个常用版本分别是 IPv4 和 IPv6", "IP 地址中的一字节用一个十进制数（0～255）表示", "192.168.1.360 是一个合法的 IP 地址"], [3], "每段最大 255，<strong>360 超出范围</strong>，不合法。")
  ];

  window.SUBJECT_JAVA = {
    id: "java",
    shortName: "Java",
    icon: "JV",
    iconBg: "linear-gradient(135deg, #f97316, #ef4444)",
    brandTitle: "Java 道场",
    brandSub: "Java 选择判断",
    heroTag: "配套《Java 基础选择与判断题整理》· 11 章原题 1:1 对应",
    heroTitle: "Java 道场 · 选择判断",
    heroDesc: (summary, xp) => `把 ${summary} 按教材 11 章拆成 11 关。每道题直接<strong>点选作答、自动判分</strong>，立刻看到正确答案与解析；答对自动点亮掌握，答错自动收进错题本，刷满 ${xp} XP。`,
    stat3: (qs) => ({ val: qs.filter(q => q.code).length, lbl: "读代码题（带代码块）" }),
    ranks: ["还没出发", "Hello World", "语法学徒", "对象工匠", "API 能手", "并发架构师", "Java 道场宗师"],
    examModes: [
      { id: "mix", label: "🎲 随机 20 题（判断+选择）", count: 20 },
      { id: "judge", label: "✓✗ 20 题判断速刷", count: 20, types: ["judge"] },
      { id: "choice", label: "🔘 15 题选择专练", count: 15, types: ["choice"] }
    ],
    strategies: [
      { h: "🎯 保及格突击路线（约 40 分钟）", p: "先刷 <strong>第 3、4 关（面向对象）</strong> 和 <strong>第 6 关（String）</strong>：读代码题集中在这里，最容易丢分；再用「✓✗ 20 题判断速刷」过一遍全部判断题。" },
      { h: "🔥 冲高分完整路线（约 80 分钟）", p: "按 1→11 关顺序全部做一遍，每题看完解析再走；做完后进入<strong>错题本</strong>反复抽测，直到全部连对 3 次清空。" },
      { h: "🖨️ 考前 10 分钟速查", p: "打开左侧<strong>「考前速查表」</strong>，集中过一遍易混点：continue / break、== / equals、F7 / F8、start() 后是就绪态、端口 2 字节等。" }
    ],
    cheatHtml: `
    <div class="formula-grid">
      <div class="formula-card">
        <h4>☕ 基础与语法易混点</h4>
        <ul>
          <li><strong>JDK ⊃ JRE ⊃ JVM</strong>；JRE 不含开发工具；编译 <strong>javac</strong>、运行 <strong>java</strong></li>
          <li>IDEA 调试：<strong>F7 进入</strong>方法，<strong>F8 不进入</strong></li>
          <li>continue 结束<strong>本次</strong>循环，break 跳出循环；case 后 break 可省（穿透）</li>
          <li>String 是<strong>引用类型</strong>；10 / 3 = 3（整除）</li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🧱 面向对象</h4>
        <ul>
          <li>三大特征：<strong>封装、继承、多态</strong>；类单继承、接口多实现</li>
          <li>this 不能用于 <strong>static</strong> 方法；static 不能修饰<strong>顶级类</strong></li>
          <li>static 代码块：<strong>类加载时</strong>执行一次</li>
          <li>抽象类 <strong>abstract</strong>；无方法体 = 抽象方法；接口变量 = public static final</li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>📚 API / 集合 / IO</h4>
        <ul>
          <li>== 比地址，equals 比内容；String <strong>不可变</strong></li>
          <li>substring <strong>含头不含尾</strong>；Math.round 返回 <strong>long</strong></li>
          <li>ArrayList 索引从 <strong>0</strong>；values() 返回<strong>值</strong>，keySet() 返回键</li>
          <li>read() 末尾返回 <strong>-1</strong>；输入流 InputStream、输出流 OutputStream</li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🧵 JDBC / 线程 / 网络</h4>
        <ul>
          <li>ResultSet 初始在<strong>第一行之前</strong>，next() 下移；多结果用 <strong>execute()</strong></li>
          <li>start() / 阻塞结束 → <strong>就绪</strong>；JVM 默认<strong>抢占式</strong>调度</li>
          <li>端口 <strong>2 字节</strong>（0～65535）；TCP 三次握手</li>
          <li>ServerSocket.<strong>accept()</strong>；DatagramSocket.<strong>receive()</strong>；DatagramPacket 打包</li>
        </ul>
      </div>
    </div>`,
    levels,
    questions
  };
})();

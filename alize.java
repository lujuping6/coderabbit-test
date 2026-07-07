// UnsafeDeserialize.java
import java.io.*;
public class UnsafeDeserialize {
    public static void readObj(byte[] data) throws Exception {
        ByteArrayInputStream bis = new ByteArrayInputStream(data);
        ObjectInputStream ois = new ObjectInputStream(bis);
        // 漏洞：直接反序列化未信任数据，触发恶意类执行
        Object obj = ois.readObject();
    }
}

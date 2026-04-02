public class java1 {
    public static void main(String[] args) {
        int num = 248917;
        int count = 0;

        while (num != 0) {
            num = num / 10;
            count++;
        }

        System.out.println("Number of digits: " + count);
    }
}
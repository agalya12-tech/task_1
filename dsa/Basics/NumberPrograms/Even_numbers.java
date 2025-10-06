public class Even_numbers {
    public static void main(String[] args) {
        int sum=0;
        int product=2;
        for (int i=2; i<=10; i=i+2){
            sum=sum+i;
            product=product*i;
        }
        System.out.println(sum);
        System.out.println(product);
    }
}

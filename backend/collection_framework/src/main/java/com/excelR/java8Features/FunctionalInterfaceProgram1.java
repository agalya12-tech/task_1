package com.excelR.ListProgram.java8Features;

public class FunctionalInterfaceProgram1 {
    public static void main(String[] args) {
        Program1 p1 =() -> {
            System.out.println("m1 method from Program1 interface");
        };
        Program1 p2 =() -> System.out.println("m2 method from Program1 interface");
        p1.m1();
        p2.m1();
    }
}


@FunctionalInterface
interface Program1{
    void m1();
}
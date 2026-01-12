package com.excelR.ListProgram.QueueProgram;

import java.util.LinkedList;
import java.util.*;

public class QueueProgram1 {
    public static void main(String[] args) {
        Queue<String> q=new LinkedList<>();
//        System.out.println(q.element()); //NSEException q.peek() --- null (to add element)
//        q.remove(); //NSEEexception q.poll() --- null  (to remove 1st element)

        q.add("One");
        q.add("Two");
        q.add("Three");
        q.add("Four");
        q.add("Five");
        System.out.println(q);
        System.out.println(q.element());
        q.remove(); //One
        System.out.println(q.element()); //two
        System.out.println(q.element());
        System.out.println(q);
    }
} 
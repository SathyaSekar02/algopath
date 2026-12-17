export const problems = [
  {
    "id": 1,
    "slug": "largest-element",
    "title": "Largest Element in an Array",
    "topic": "Arrays",
    "difficulty": "Easy",
    "description": "Given an array of integers, return the largest element.",
    "inputFormat": "First line: n. Second line: n space-separated integers.",
    "outputFormat": "Print the largest integer.",
    "examples": [
      {
        "input": "5\n3 2 1 5 2",
        "output": "5"
      }
    ],
    "hints": [
      "Start by assuming the first element is the largest.",
      "Visit every remaining element and update your answer when needed."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int largestElement(int[] nums) { return 0; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nint largestElement(vector<int>& nums) { return 0; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint largestElement(int nums[], int n) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def largest_element(nums):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 2,
    "slug": "second-largest",
    "title": "Second Largest Element",
    "topic": "Arrays",
    "difficulty": "Easy",
    "description": "Find the second-largest distinct element in an array. Print -1 if it does not exist.",
    "inputFormat": "n followed by n integers.",
    "outputFormat": "Print the second-largest distinct value or -1.",
    "examples": [
      {
        "input": "6\n12 35 1 10 34 1",
        "output": "34"
      }
    ],
    "hints": [
      "Track the largest and second-largest values together.",
      "Do not treat a duplicate of the largest as the second-largest."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int secondLargest(int[] nums) { return 0; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nint secondLargest(vector<int>& nums) { return 0; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint secondLargest(int nums[], int n) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def second_largest(nums):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 3,
    "slug": "linear-search",
    "title": "Linear Search",
    "topic": "Arrays",
    "difficulty": "Easy",
    "description": "Find the index of a target value in an array. Print -1 if absent.",
    "inputFormat": "n, then n integers, then target.",
    "outputFormat": "Print the first matching index (zero-based), or -1.",
    "examples": [
      {
        "input": "5\n4 2 7 1 9\n7",
        "output": "2"
      }
    ],
    "hints": [
      "Check elements from left to right.",
      "Stop when the target is found."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int linearSearch(int[] nums, int target) { return 0; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nint linearSearch(vector<int>& nums, int target) { return 0; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint linearSearch(int nums[], int n, int target) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def linear_search(nums, target):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 4,
    "slug": "two-sum",
    "title": "Two Sum",
    "topic": "Arrays",
    "difficulty": "Easy",
    "description": "Return the zero-based indices of two different elements whose sum equals the target.",
    "inputFormat": "n, n integers, then target.",
    "outputFormat": "Print two indices separated by a space.",
    "examples": [
      {
        "input": "4\n2 7 11 15\n9",
        "output": "0 1"
      }
    ],
    "hints": [
      "A brute-force solution checks every pair.",
      "A HashMap can store values already seen."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int[] twoSum(int[] nums, int target) { return new int[0]; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nvector<int> twoSum(vector<int>& nums, int target) { return {}; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nvoid twoSum(int nums[], int n, int target) {  }\n\nint main(void) { return 0; }",
      "python": "def two_sum(nums, target):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 5,
    "slug": "reverse-string",
    "title": "Reverse a String",
    "topic": "Strings",
    "difficulty": "Easy",
    "description": "Read a string and print its characters in reverse order.",
    "inputFormat": "A single line of text.",
    "outputFormat": "The reversed string.",
    "examples": [
      {
        "input": "algopath",
        "output": "htopogla"
      }
    ],
    "hints": [
      "Strings can be traversed from the last index to the first.",
      "Build a new result or swap characters in place."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static String reverseString(String s) { return \"\"; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nstring reverseString(string s) { return \"\"; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nvoid reverseString(char s[]) {  }\n\nint main(void) { return 0; }",
      "python": "def reverse_string(s):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 6,
    "slug": "valid-palindrome",
    "title": "Valid Palindrome",
    "topic": "Strings",
    "difficulty": "Easy",
    "description": "Check whether the given string reads the same forward and backward, ignoring letter case.",
    "inputFormat": "A single line string.",
    "outputFormat": "Print true or false.",
    "examples": [
      {
        "input": "Level",
        "output": "true"
      }
    ],
    "hints": [
      "Compare characters from both ends.",
      "Move two pointers toward the centre."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static boolean isPalindrome(String s) { return false; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nbool isPalindrome(string s) { return false; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint isPalindrome(char s[]) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def is_palindrome(s):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 7,
    "slug": "bubble-sort",
    "title": "Bubble Sort",
    "topic": "Searching & Sorting",
    "difficulty": "Easy",
    "description": "Sort the given array in ascending order using Bubble Sort.",
    "inputFormat": "n followed by n integers.",
    "outputFormat": "Print sorted values separated by spaces.",
    "examples": [
      {
        "input": "5\n5 1 4 2 8",
        "output": "1 2 4 5 8"
      }
    ],
    "hints": [
      "Compare adjacent elements.",
      "After each pass, the largest unsorted value reaches the end."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static void bubbleSort(int[] nums) {  } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nvoid bubbleSort(vector<int>& nums) {  }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nvoid bubbleSort(int nums[], int n) {  }\n\nint main(void) { return 0; }",
      "python": "def bubble_sort(nums):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 8,
    "slug": "selection-sort",
    "title": "Selection Sort",
    "topic": "Searching & Sorting",
    "difficulty": "Easy",
    "description": "Sort an array in ascending order using Selection Sort.",
    "inputFormat": "n followed by n integers.",
    "outputFormat": "Print the sorted array.",
    "examples": [
      {
        "input": "5\n64 25 12 22 11",
        "output": "11 12 22 25 64"
      }
    ],
    "hints": [
      "Find the minimum element in the unsorted part.",
      "Swap it with the first unsorted position."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static void selectionSort(int[] nums) {  } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nvoid selectionSort(vector<int>& nums) {  }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nvoid selectionSort(int nums[], int n) {  }\n\nint main(void) { return 0; }",
      "python": "def selection_sort(nums):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 9,
    "slug": "insertion-sort",
    "title": "Insertion Sort",
    "topic": "Searching & Sorting",
    "difficulty": "Easy",
    "description": "Sort an integer array using insertion sort.",
    "inputFormat": "n followed by n integers.",
    "outputFormat": "Print the sorted array.",
    "examples": [
      {
        "input": "5\n5 2 4 6 1",
        "output": "1 2 4 5 6"
      }
    ],
    "hints": [
      "Maintain a sorted prefix.",
      "Insert each next value into its correct position."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static void insertionSort(int[] nums) {  } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nvoid insertionSort(vector<int>& nums) {  }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nvoid insertionSort(int nums[], int n) {  }\n\nint main(void) { return 0; }",
      "python": "def insertion_sort(nums):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 10,
    "slug": "binary-search",
    "title": "Binary Search",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "description": "Find the target in a sorted array using binary search.",
    "inputFormat": "n, sorted n integers, target.",
    "outputFormat": "Print the target index or -1.",
    "examples": [
      {
        "input": "6\n1 3 5 7 9 11\n7",
        "output": "3"
      }
    ],
    "hints": [
      "Use low and high boundaries.",
      "Compare the target with the middle element."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int binarySearch(int[] nums, int target) { return 0; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nint binarySearch(vector<int>& nums, int target) { return 0; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint binarySearch(int nums[], int n, int target) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def binary_search(nums, target):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 11,
    "slug": "search-insert-position",
    "title": "Search Insert Position",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "description": "Return the index where target exists or should be inserted in a sorted array.",
    "inputFormat": "n, sorted n integers, target.",
    "outputFormat": "Print the insert position.",
    "examples": [
      {
        "input": "4\n1 3 5 6\n2",
        "output": "1"
      }
    ],
    "hints": [
      "The answer is the lower-bound position.",
      "When value is smaller than target, move low right."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int searchInsert(int[] nums, int target) { return 0; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nint searchInsert(vector<int>& nums, int target) { return 0; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint searchInsert(int nums[], int n, int target) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def search_insert(nums, target):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 12,
    "slug": "factorial-recursion",
    "title": "Factorial Using Recursion",
    "topic": "Recursion",
    "difficulty": "Easy",
    "description": "Calculate n factorial using a recursive function.",
    "inputFormat": "A non-negative integer n.",
    "outputFormat": "Print n factorial.",
    "examples": [
      {
        "input": "5",
        "output": "120"
      }
    ],
    "hints": [
      "Define the base case for 0 or 1.",
      "Use n multiplied by factorial of n - 1."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static long factorial(int n) { return 0L; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nlong long factorial(int n) { return 0; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nlong long factorial(int n) {  }\n\nint main(void) { return 0; }",
      "python": "def factorial(n):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 13,
    "slug": "fibonacci-recursion",
    "title": "Fibonacci Number",
    "topic": "Recursion",
    "difficulty": "Easy",
    "description": "Print the nth Fibonacci number. Assume F(0)=0 and F(1)=1.",
    "inputFormat": "An integer n.",
    "outputFormat": "Print F(n).",
    "examples": [
      {
        "input": "7",
        "output": "13"
      }
    ],
    "hints": [
      "The first two values are known.",
      "Each later value is the sum of the previous two."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int fibonacci(int n) { return 0; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nint fibonacci(int n) { return 0; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint fibonacci(int n) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def fibonacci(n):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 14,
    "slug": "reverse-linked-list",
    "title": "Reverse a Linked List",
    "topic": "Linked Lists",
    "difficulty": "Medium",
    "description": "Given a sequence representing a linked list, print it in reverse order.",
    "inputFormat": "n followed by n values.",
    "outputFormat": "Print the values in reverse order.",
    "examples": [
      {
        "input": "4\n1 2 3 4",
        "output": "4 3 2 1"
      }
    ],
    "hints": [
      "Track previous, current and next nodes.",
      "Reverse each next pointer."
    ],
    "starterCode": {
      "java": "class ListNode { int val; ListNode next; }\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static ListNode reverseList(ListNode head) { return null; } }",
      "cpp": "struct ListNode { int val; ListNode* next; };\nListNode* reverseList(ListNode* head) { return nullptr; }\n\nint main() { return 0; }",
      "c": "#include <stddef.h>\nstruct ListNode { int val; struct ListNode* next; };\nstruct ListNode* reverseList(struct ListNode* head) { return NULL; }\n\nint main(void) { return 0; }",
      "python": "def reverse_list(head):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 15,
    "slug": "middle-linked-list",
    "title": "Middle of a Linked List",
    "topic": "Linked Lists",
    "difficulty": "Easy",
    "description": "For this array-based representation, print the middle element. For even length, print the second middle.",
    "inputFormat": "n followed by n values.",
    "outputFormat": "Print the middle value.",
    "examples": [
      {
        "input": "5\n1 2 3 4 5",
        "output": "3"
      }
    ],
    "hints": [
      "A slow and fast pointer approach is common.",
      "The fast pointer moves twice as quickly."
    ],
    "starterCode": {
      "java": "class ListNode { int val; ListNode next; }\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static ListNode middleNode(ListNode head) { return null; } }",
      "cpp": "struct ListNode { int val; ListNode* next; };\nListNode* middleNode(ListNode* head) { return nullptr; }\n\nint main() { return 0; }",
      "c": "#include <stddef.h>\nstruct ListNode { int val; struct ListNode* next; };\nstruct ListNode* middleNode(struct ListNode* head) { return NULL; }\n\nint main(void) { return 0; }",
      "python": "def middle_node(head):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 16,
    "slug": "valid-parentheses",
    "title": "Valid Parentheses",
    "topic": "Stacks & Queues",
    "difficulty": "Medium",
    "description": "Determine whether brackets in the input string are correctly balanced.",
    "inputFormat": "A string containing brackets.",
    "outputFormat": "Print true or false.",
    "examples": [
      {
        "input": "{[()]}",
        "output": "true"
      }
    ],
    "hints": [
      "Opening brackets should be pushed onto a stack.",
      "A closing bracket must match the most recent opening bracket."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static boolean isValid(String s) { return false; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nbool isValid(string s) { return false; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint isValid(char s[]) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def is_valid(s):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 17,
    "slug": "queue-using-array",
    "title": "Queue Operations",
    "topic": "Stacks & Queues",
    "difficulty": "Easy",
    "description": "Read a sequence of integers and print them in FIFO order after enqueue operations.",
    "inputFormat": "n followed by n integers.",
    "outputFormat": "Print the queue values.",
    "examples": [
      {
        "input": "4\n10 20 30 40",
        "output": "10 20 30 40"
      }
    ],
    "hints": [
      "A queue follows First In, First Out.",
      "The first inserted item is removed first."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int[] processQueue(int[] operations) { return new int[0]; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nvector<int> processQueue(vector<int>& operations) { return {}; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nvoid processQueue(int operations[], int n) {  }\n\nint main(void) { return 0; }",
      "python": "def process_queue(operations):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 18,
    "slug": "tree-inorder",
    "title": "Inorder Traversal",
    "topic": "Trees",
    "difficulty": "Medium",
    "description": "Given a binary tree represented as a list, print its inorder traversal. Use -1 for missing nodes.",
    "inputFormat": "n followed by level-order values.",
    "outputFormat": "Print inorder values.",
    "examples": [
      {
        "input": "7\n1 2 3 4 5 -1 6",
        "output": "4 2 5 1 3 6"
      }
    ],
    "hints": [
      "Inorder means left, root, right.",
      "Use recursion to traverse subtrees."
    ],
    "starterCode": {
      "java": "import java.util.*;\nclass TreeNode { int val; TreeNode left, right; }\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static List<Integer> inorderTraversal(TreeNode root) { return null; } }",
      "cpp": "struct TreeNode { int val; TreeNode* left; TreeNode* right; };\nvector<int> inorderTraversal(TreeNode* root) { return {}; }\n\nint main() { return 0; }",
      "c": "struct TreeNode { int val; struct TreeNode* left; struct TreeNode* right; };\nvoid inorderTraversal(struct TreeNode* root) { }\n\nint main(void) { return 0; }",
      "python": "def inorder_traversal(root):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 19,
    "slug": "max-depth-tree",
    "title": "Maximum Depth of Binary Tree",
    "topic": "Trees",
    "difficulty": "Easy",
    "description": "Find the maximum number of nodes along a root-to-leaf path.",
    "inputFormat": "A simplified tree level-order representation.",
    "outputFormat": "Print the maximum depth.",
    "examples": [
      {
        "input": "3\n1 2 3",
        "output": "2"
      }
    ],
    "hints": [
      "An empty tree has depth zero.",
      "Depth is one plus the larger subtree depth."
    ],
    "starterCode": {
      "java": "class TreeNode { int val; TreeNode left, right; }\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int maxDepth(TreeNode root) { return 0; } }",
      "cpp": "struct TreeNode { int val; TreeNode* left; TreeNode* right; };\nint maxDepth(TreeNode* root) { return 0; }\n\nint main() { return 0; }",
      "c": "struct TreeNode { int val; struct TreeNode* left; struct TreeNode* right; };\nint maxDepth(struct TreeNode* root) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def max_depth(root):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  },
  {
    "id": 20,
    "slug": "fibonacci-dp",
    "title": "Fibonacci with Dynamic Programming",
    "topic": "Graphs & Dynamic Programming",
    "difficulty": "Medium",
    "description": "Calculate the nth Fibonacci number using an iterative DP approach.",
    "inputFormat": "An integer n.",
    "outputFormat": "Print F(n).",
    "examples": [
      {
        "input": "10",
        "output": "55"
      }
    ],
    "hints": [
      "Store the two previous states.",
      "Build the answer from smaller subproblems."
    ],
    "starterCode": {
      "java": "import java.util.*;\npublic class Main { public static void main(String[] args) { /* Add input handling here */ } static int fib(int n) { return 0; } }",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\nint fib(int n) { return 0; }\n\nint main() { return 0; }",
      "c": "#include <stdio.h>\nint fib(int n) { return 0; }\n\nint main(void) { return 0; }",
      "python": "def fib(n):\n    pass\n\nif __name__ == \"__main__\":\n    # Add input handling and function calls here\n    pass"
    }
  }
];

export function getProblemBySlug(slug) {
  return problems.find(problem => problem.slug === slug);
}

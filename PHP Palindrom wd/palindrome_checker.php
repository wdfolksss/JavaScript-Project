<?php
function isPalindrome($str) {
    $cleanedStr = strtolower(preg_replace('/[^a-z0-9]/', '', $str));
    $reverseStr = strrev($cleanedStr);
    return $cleanedStr === $reverseStr;
}

$input1 = "kasur haji ijah rusak";

if (isPalindrome($input1)) {
    echo "'$input1' adalah palindrom.";
} else {
    echo "'$input1' bukan palindrom.";
}
?>

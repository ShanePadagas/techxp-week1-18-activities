<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My PHP Profile</title>
</head>
<body>
    <h1>My PHP Profile</h1>

    <?php
    ini_set("display_errors", "1");
error_reporting(E_ALL);
    $name = "Hazel shane Padagas";
    $course = "Information Technology";
    $score = 90;

    echo "<p>Hello, $name! You are taking $course and your score is $score.</p>";

    echo '<p>Hello, ' . $name . '! You are taking ' . $course . ' and your score is ' . $score . '.</p>';

    $student = [
        "name" => $name,
        "course" => $course,
        "score" => $score,
        "section" => "BSIT-3C"
    ];

    echo "<p>Student name: " . $student["name"] . "</p>";
    echo "<p>Student section: " . $student["section"] . "</p>";
    echo '<p>Raw output: <b>Hi</b></p>';
echo '<p>Escaped output: ' . htmlspecialchars('<b>Hi</b>') . '</p>';
    ?>
</body>
</html>

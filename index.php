<!DOCTYPE html>

<html lang="en">
<head>
    <meta charset="utf-8"/>
    <title>Timer</title>
    <link rel="stylesheet" href="css/style.css?v=(<?php echo time(); ?>">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
</head>

<body>

    <div id = "wind" class="wind">
        <div id="circle" class="circle">
            <div id="timerMain">00:00.00</div>
            <div id="timer">00:00.00</div>
        </div>

        <div class="buttons">
            <i id="flag" class="bi bi-flag-fill box"></i>
            <i id="play" class="bi bi-play-circle-fill box"></i>
            <i id="restart" class="bi bi-arrow-clockwise box"></i>
        </div>



    </div>
    <ul id="intervals"></ul>
    <script src = "script.js?v=(<?php echo time(); ?>)"></script>

</body>
</html>



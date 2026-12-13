<?php
namespace Portal\Attendance;

function grade_status(int $percent): string
{
    return $percent >= 80 ? 'Attendance met' : 'Review attendance';
}

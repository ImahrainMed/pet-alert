<?php

namespace App\Enum;

enum AlertType: string
{
    case LOST = 'lost';
    case FOUND = 'found';

    public function label(): string
    {
        return match($this) {
            self::LOST => 'Lost Pet',
            self::FOUND => 'Found Pet',
        };
    }

    public static function choices(): array
    {
        return array_column(self::cases(), 'value');
    }
}

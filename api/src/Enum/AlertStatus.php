<?php

namespace App\Enum;

enum AlertStatus: string
{
    case OPEN = 'open';
    case MATCHED = 'matched';
    case CLOSED = 'closed';

    public function label(): string
    {
        return match($this) {
            self::OPEN => 'Open',
            self::MATCHED => 'Matched',
            self::CLOSED => 'Closed',
        };
    }

    public static function choices(): array
    {
        return array_column(self::cases(), 'value');
    }
}

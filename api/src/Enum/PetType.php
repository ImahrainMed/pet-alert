<?php

namespace App\Enum;

enum PetType: string
{
    case DOG = 'dog';
    case CAT = 'cat';
    case BIRD = 'bird';
    case RABBIT = 'rabbit';
    case OTHER = 'other';

    public function label(): string
    {
        return match($this) {
            self::DOG => 'Dog',
            self::CAT => 'Cat',
            self::BIRD => 'Bird',
            self::RABBIT => 'Rabbit',
            self::OTHER => 'Other',
        };
    }

    public static function choices(): array
    {
        return array_column(self::cases(), 'value');
    }
}

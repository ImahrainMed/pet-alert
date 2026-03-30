<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use App\Enum\AlertStatus;
use App\Enum\AlertType;
use App\Repository\AlertRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Serializer\Attribute\Groups;

#[ApiResource(
    normalizationContext: ['groups' => ['alert:read']],
    denormalizationContext: ['groups' => ['alert:write']],
)]
#[ORM\Entity(repositoryClass: AlertRepository::class)]
class Alert
{
    public function __construct()
    {
        $this->status = AlertStatus::OPEN;
    }

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[Groups(['alert:read', 'alert:write'])]
    #[ORM\Column(length: 255)]
    private ?string $location = null;

    #[Groups(['alert:read', 'alert:write'])]
    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $description = null;

    #[Groups(['alert:read', 'alert:write'])]
    #[ORM\Column(enumType: AlertType::class)]
    private AlertType $type;

    #[Groups(['alert:read', 'alert:write'])]
    #[ORM\Column(enumType: AlertStatus::class)]
    private AlertStatus $status;
    #[Groups(['alert:read', 'alert:write'])]
    #[ORM\Column]
    private ?\DateTimeImmutable $createdAt = null;

    #[Groups(['alert:read', 'alert:write'])]
    #[ORM\ManyToOne(inversedBy: 'alerts')]
    private ?Pet $Pet = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getLocation(): ?string
    {
        return $this->location;
    }

    public function setLocation(string $location): static
    {
        $this->location = $location;

        return $this;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(?string $description): static
    {
        $this->description = $description;

        return $this;
    }

    public function getType(): AlertType
    {
        return $this->type;
    }

    public function setType(AlertType $type): void
    {
        $this->type = $type;
    }

    public function getStatus(): AlertStatus
    {
        return $this->status;
    }

    public function setStatus(AlertStatus $status): void
    {
        $this->status = $status;
    }


    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTimeImmutable $createdAt): static
    {
        $this->createdAt = $createdAt;

        return $this;
    }

    public function getPet(): ?Pet
    {
        return $this->Pet;
    }

    public function setPet(?Pet $Pet): static
    {
        $this->Pet = $Pet;

        return $this;
    }
}

<?php

namespace App\Domain\Identity\Mail;

use Illuminate\Support\Facades\Http;
use RuntimeException;
use Symfony\Component\Mailer\SentMessage;
use Symfony\Component\Mailer\Transport\AbstractTransport;
use Symfony\Component\Mime\Address;
use Symfony\Component\Mime\Message;
use Symfony\Component\Mime\MessageConverter;

/**
 * Lightweight HTTPS mail transport for Brevo's transactional email API.
 * Uses port 443 so email delivery works on hosts that block outbound SMTP.
 */
final class BrevoTransport extends AbstractTransport
{
    private const ENDPOINT = 'https://api.brevo.com/v3/smtp/email';

    public function __construct(private readonly string $apiKey)
    {
        parent::__construct();
    }

    protected function doSend(SentMessage $message): void
    {
        $original = $message->getOriginalMessage();
        if (! $original instanceof Message) {
            throw new RuntimeException('BrevoTransport requires a structured MIME message.');
        }

        $email = MessageConverter::toEmail($original);
        $from = $email->getFrom()[0] ?? null;

        $sender = [
            'email' => $from !== null ? $from->getAddress() : (string) config('mail.from.address'),
        ];

        $fromName = $from !== null ? $from->getName() : (string) config('mail.from.name', '');
        if ($fromName !== '') {
            $sender['name'] = $fromName;
        }

        $payload = [
            'sender' => $sender,
            'to' => array_values(array_map(
                fn (Address $address): array => $this->formatRecipient($address),
                $email->getTo(),
            )),
            'subject' => (string) $email->getSubject(),
        ];

        $html = $email->getHtmlBody();
        if (is_string($html) && $html !== '') {
            $payload['htmlContent'] = $html;
        }

        $text = $email->getTextBody();
        if (is_string($text) && $text !== '') {
            $payload['textContent'] = $text;
        }

        $response = Http::timeout(10)
            ->acceptJson()
            ->withHeaders([
                'api-key' => $this->apiKey,
            ])
            ->post(self::ENDPOINT, $payload);

        if ($response->failed()) {
            throw new RuntimeException(sprintf(
                'Brevo API request failed (%d): %s',
                $response->status(),
                $response->body(),
            ));
        }
    }

    /**
     * @return array{email: string, name?: string}
     */
    private function formatRecipient(Address $address): array
    {
        $entry = ['email' => $address->getAddress()];

        if ($address->getName() !== '') {
            $entry['name'] = $address->getName();
        }

        return $entry;
    }

    public function __toString(): string
    {
        return 'brevo';
    }
}

<?php

use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;

test('brevo mail driver posts transactional email over https', function () {
    config([
        'services.brevo.key' => 'xkeysib-test-key',
        'mail.from.address' => 'no-reply@xhopy.test',
        'mail.from.name' => 'XHopy',
    ]);

    Http::fake([
        'https://api.brevo.com/v3/smtp/email' => Http::response(['messageId' => '<abc@brevo>'], 201),
    ]);

    Mail::mailer('brevo')->raw('Your verification code is 123456', function ($message): void {
        $message->to('shopper@example.com', 'Shopper')->subject('Verify your email');
    });

    Http::assertSent(function (Request $request): bool {
        return $request->url() === 'https://api.brevo.com/v3/smtp/email'
            && $request->hasHeader('api-key', 'xkeysib-test-key')
            && $request['sender']['email'] === 'no-reply@xhopy.test'
            && $request['to'][0]['email'] === 'shopper@example.com'
            && $request['subject'] === 'Verify your email'
            && str_contains((string) ($request['textContent'] ?? ''), '123456');
    });
});

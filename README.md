# Private Email Intersection using OPRF

This project demonstrates a privacy-preserving protocol to find the intersection of two email lists without revealing the email addresses themselves. It uses an **Oblivious Pseudorandom Function (OPRF)** to ensure that neither party learns about emails that are not in the intersection.

## Overview

The protocol allows two parties (a server and a client) to discover which email addresses they have in common without exposing their non-overlapping emails. This is achieved through a cryptographic protocol that operates in 5 alternating steps between the server and client.

## How It Works

The OPRF protocol ensures that:

- The server never sees the client's email addresses in plaintext
- The client never sees the server's email addresses in plaintext
- Both parties only learn which emails are in the intersection
- The protocol is secure against malicious participants

### Protocol Flow

```
Server Step 1 → Client Step 1 → Server Step 2 → Client Step 2 → Server Step 3
```

## Installation

```bash
yarn install
```

## Usage

### Prerequisites

1. **Server**: Create `server_emails.txt` with one email address per line
2. **Client**: Create `client_emails.txt` with one email address per line

Example files are already provided with sample email addresses.

### Step-by-Step Execution

#### Step 1: Server generates keys

```bash
npx tsx server_step_1.ts
```

- Generates a private/public key pair
- Creates `public_key.txt`
- **Action**: Share `public_key.txt` with the client

#### Step 2: Client creates blinded evaluation request

```bash
npx tsx client_step_1.ts
```

- Reads client email list from `client_emails.txt`
- Creates blinded tokens using the server's public key
- Generates `evaluation_request.txt` and `finalization_data.txt`
- **Action**: Share `evaluation_request.txt` with the server

#### Step 3: Server evaluates blinded request

```bash
npx tsx server_step_2.ts
```

- Processes the blinded evaluation request using the private key
- Creates `evaluation.txt`
- **Action**: Share `evaluation.txt` with the client

#### Step 4: Client finalizes tokens

```bash
npx tsx client_step_2.ts
```

- Unblinds the server's evaluation using the finalization data
- Creates `client_tokens.txt` with the final client email tokens
- **Action**: Share `client_tokens.txt` with the server

#### Step 5: Server computes intersection

```bash
npx tsx server_step_3.ts
```

- Evaluates its own email list to generate server tokens
- Compares server tokens with client tokens
- Writes the intersection count to `intersection.txt`

### Results

After completing all steps, `intersection.txt` will contain the tokens representing emails that exist in both lists. The number of lines in this file indicates how many email addresses are shared between the two parties.

## Technical Details

### Cryptographic Suite

- **Curve**: P-384
- **Hash**: SHA-384
- Uses the `@cloudflare/voprf-ts` library implementation

### Security Properties

1. **Obliviousness**: The server learns nothing about client emails not in the intersection
2. **Privacy**: The client learns nothing about server emails not in the intersection
3. **Correctness**: Both parties can verify they computed the same intersection
4. **Unlinkability**: Tokens cannot be linked back to original email addresses without the private key

### File Formats

- **Email lists**: Plain text, one email per line
- **Cryptographic data**: Base64-encoded binary data
- **Keys**: Base64-encoded for portability

### Email Normalization

Before processing, all email addresses are normalized to ensure consistent matching. The normalization process includes:

#### Standard Normalization (All Email Providers)

- **Trimming**: Removes leading and trailing whitespace
- **Case conversion**: Converts to lowercase

#### Gmail-Specific Normalization

For Gmail addresses (`@gmail.com` and `@googlemail.com`), additional normalization is applied:

- **Dot removal**: All dots (`.`) are removed from the username portion
- **Plus addressing**: Everything after the first plus sign (`+`) in the username is removed
- **Domain standardization**: `@googlemail.com` addresses are converted to `@gmail.com`

#### Examples

| Original Email                  | Normalized Email    |
| ------------------------------- | ------------------- |
| `John.Doe+newsletter@gmail.com` | `johndoe@gmail.com` |
| `j.o.h.n@googlemail.com`        | `john@gmail.com`    |
| `user+tag1+tag2@gmail.com`      | `user@gmail.com`    |
| `User@Example.Com`              | `user@example.com`  |
| `spaced@domain.org`             | `spaced@domain.org` |

This normalization ensures that Gmail aliases are treated as equivalent, improving the accuracy of intersection detection while maintaining privacy.

## Example

With the provided sample data:

- `client_emails.txt`: 18 email addresses
- `server_emails.txt`: 12 email addresses
- Expected intersection: 6 common email addresses

Run through all 5 steps to see the protocol in action!

## Dependencies

- `@cloudflare/voprf-ts`: OPRF implementation
- `typescript`: Type checking and compilation
- `tsx`: TypeScript execution
- `@types/node`: Node.js type definitions

## Use Cases

This protocol is useful for:

- Marketing list deduplication between partners
- Privacy-preserving customer matching
- Secure contact discovery
- Research collaboration without data sharing
- Any scenario requiring private set intersection

## Security Considerations

- The protocol assumes both parties follow the steps correctly
- Private keys should be kept secure and never shared
- In production, transport security (TLS) should protect file exchanges
- Consider using authenticated channels for file sharing

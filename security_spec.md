# Especificação de Segurança do Firestore (Fase 0 — Payload-First TDD)

## 1. Invariantes de Dados

1. **Isolamento de PII**: Dados pessoais (`email`) residem exclusivamente em `/users/{uid}/private/{docId}` e nunca são legíveis por outros usuários autenticados (`allow read` restrito a `isOwner(uid) || isAdmin()`).
2. **Prevenção de Escalonamento de Privilégios (RBAC & Assinatura)**: Na criação de `/users/{uid}`, o usuário só pode gravar `role == 'STUDENT'`, `subscriptionTier == 'FREE'` e `subscriptionStatus == 'INACTIVE'`. Somente `isAdmin()` pode alterar `role`, `subscriptionTier` ou `subscriptionStatus`.
3. **Verificação de E-mail e Autenticação**: Todas as operações de escrita exigem `request.auth != null && request.auth.token.email_verified == true`.
4. **Integridade Temporal**: Todos os campos `createdAt`, `updatedAt`, `enrolledAt`, `completedAt`, `grantedAt` são validados exatamente contra `request.time`.
5. **Imutabilidade e Chaves Estritas**: Campos de propriedade (`uid`, `userId`, `createdAt`) são imutáveis após a criação; todas as criações exigem `keys().hasAll(...) && keys().hasOnly(...)`, e atualizações exigem `affectedKeys().hasOnly(...)`.
6. **Bloqueio de Estado Terminal em Pedidos**: Uma vez que `/users/{uid}/orders/{orderId}` atinge `status == 'PAID'`, nenhum cliente comum pode alterá-lo (`!isTerminalOrder(existing()) || isAdmin()`).

## 2. "Dirty Dozen" — 12 Payloads Maliciosos que Devem Retornar `PERMISSION_DENIED`

1. **Auto-promoção para Admin na criação de perfil**: `POST /users/uid1` com `{ role: "ADMIN", ... }` -> Negado (`data.role == 'STUDENT'`).
2. **Auto-ativação de Premium na criação de perfil**: `POST /users/uid1` com `{ subscriptionTier: "PREMIUM", subscriptionStatus: "ACTIVE" }` -> Negado.
3. **Shadow Update / Campo Fantasma no perfil**: `PATCH /users/uid1` com `{ displayName: "Novo", isVerified: true }` -> Negado por `affectedKeys().hasOnly(['displayName', 'updatedAt'])`.
4. **Spoofing de Identidade em Matrícula**: `POST /users/uid1/enrollments/crs1` autenticado como `uid2` ou com `userId: "uid2"` -> Negado (`isOwner(uid)` e `data.userId == request.auth.uid`).
5. **E-mail Não Verificado**: `POST /users/uid1` com token onde `email_verified == false` -> Negado.
6. **Spoofing de Admin por E-mail Não Verificado**: Token com `email == "jesuschrist161133@gmail.com"` e `email_verified == false` tentando escrever em `/catalogOverrides/settings` -> Negado.
7. **Leitura Transversal de PII**: Usuário `uid2` executando `GET /users/uid1/private/info` -> Negado.
8. **Listagem Global Sem Escopo**: Usuário comum tentando `LIST /contactMessages` -> Negado (`isAdmin()` ou `resource.data.userId == request.auth.uid`).
9. **Inveneno de ID (Resource Poisoning)**: `POST /users/uid1/savedArticles/<string_1500_chars>` -> Negado por `isValidId()` (`size() <= 128` e regex).
10. **Manipulação de Timestamp**: `POST /users/uid1/quizAttempts/att1` com `createdAt` do passado em vez de `request.time` -> Negado.
11. **Mutação de Campo Imutável**: `PATCH /users/uid1` alterando `createdAt` ou `uid` -> Negado.
12. **Alteração Pós-Pagamento de Pedido**: Usuário alterando `/users/uid1/orders/ord1` após `status == "PAID"` -> Negado por bloqueio de estado terminal.

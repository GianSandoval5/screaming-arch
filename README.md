# @giansandoval/screaming-arch

A TypeScript CLI to generate feature-first project structures inspired by Screaming Architecture and Clean Architecture.

The goal is simple: your project structure should scream the business domain first, not the framework.

## Links

- GitHub: [GianSandoval5/screaming-arch](https://github.com/GianSandoval5/screaming-arch)
- Issues: [Report a bug or request a feature](https://github.com/GianSandoval5/screaming-arch/issues)
- Author: [Gian Sandoval on LinkedIn](https://www.linkedin.com/in/giansandoval/)
- License: [MIT License](./LICENSE)

## Installation

Run it directly with npm:

```bash
npx @giansandoval/screaming-arch create auth
```

Or install it globally:

```bash
npm install -g @giansandoval/screaming-arch
screaming-arch create products
```

## Usage

```bash
screaming-arch create <feature-name>
```

Examples:

```bash
screaming-arch create auth
screaming-arch create products
screaming-arch create orders
screaming-arch create payments
```

## Generated structure

```text
src/
  features/
    auth/
      domain/
        entities/
          Auth.ts
        repositories/
          AuthRepository.ts
        usecases/
          GetAuthUseCase.ts
      application/
        dtos/
          AuthDTO.ts
        services/
          AuthService.ts
      infrastructure/
        datasources/
        repositories/
          AuthRepositoryImpl.ts
      presentation/
        components/
        hooks/
          useAuth.ts
        screens/
      index.ts
```

## Example

```bash
npx @giansandoval/screaming-arch create auth
```

Generates:

```text
src/features/auth
```

with domain, application, infrastructure, and presentation boundaries already separated.

## Why Screaming Architecture?

Screaming Architecture makes the business capability visible from the top-level structure. Instead of organizing code around tools, frameworks, or delivery mechanisms, each feature owns its domain model, use cases, adapters, and presentation pieces.

This keeps the feature easy to scan, test, replace, and evolve as the project grows.

## Commands

```bash
screaming-arch --help
screaming-arch -h
screaming-arch create <feature-name>
```

Feature names are normalized to kebab-case:

```bash
screaming-arch create user-profile
screaming-arch create "user profile"
screaming-arch create UserProfile
```

## Publishing

Build and test before publishing:

```bash
npm run build
npm test
```

Publish the package publicly under the `@giansandoval` scope:

```bash
npm login
npm publish --access public
```

## License

This project is released under the [MIT License](./LICENSE).

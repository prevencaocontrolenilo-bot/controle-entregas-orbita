# Órbita — animação natalina (v2)

Módulo independente, sem dependências. Integração no sistema:

```html
<link rel="stylesheet" href="natal/src/natal.css">
<script type="module">import { autoStart } from './natal/src/natal.js'; autoStart({ base: './natal/assets/' });</script>
```

- Aprovação: edite `approved` em `src/config.js`. Só itens aprovados são carregados.
- Temporada automática: 01/12 a 06/01. Preferência do usuário (`setPref('on'|'off')`) prevalece.
- Respeita `prefers-reduced-motion` e modo economia de dados; pausa com a aba oculta.
- Publicação só manual (`workflow_dispatch`), apenas a pasta `dist/`, nunca as artes originais nem este documento.

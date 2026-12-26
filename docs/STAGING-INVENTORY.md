# Ink Impact UI v0.1.0 — reproducible staging inventory

Verified release and offline preparation source: `02ea90035e077fc1807ead1eb786ca28f2adda85`. Independent build toolchain Node.js `24.24.0` and npm `11.21.3`. Each variant has 15 archives (umbrella + 14 individuals). The 30 npm archives are prepared, not submitted. The 15 GitHub-compatible archives are the exact archives attached to the public GitHub prereleases. This permanent inventory survives temporary Action artifact expiry.

Check out the exact preparation commit below, not the later documentation-only head. See [distribution guide](DISTRIBUTION.md).

```sh
git checkout --detach 02ea90035e077fc1807ead1eb786ca28f2adda85
node --version
npm --version
node tools/prepare-preview.mjs . /tmp/ink-personal-preview brajesh31 npm 02ea90035e077fc1807ead1eb786ca28f2adda85
node tools/prepare-preview.mjs . /tmp/ink-org-preview brajesh31-dev npm 02ea90035e077fc1807ead1eb786ca28f2adda85
node tools/prepare-preview.mjs . /tmp/ink-github-preview brajesh31-dev github 02ea90035e077fc1807ead1eb786ca28f2adda85
```

All archives below were built and offline-installed, with file allowlists and original module and type bytes checked. Verify full SHA-256, npm shasum and source consistency before considering any later submission. If the toolchain or source changes and digest differs, do not submit as this verified archive. Hosted artifact bundles are available for their retention period in [run 51947126282](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51947126282). No public npm registry submission was performed.

Previous preparation source 944d69811054c2894b0399c2519f72dc771f7bee is retained in Git history; use this newer exact source for future staging.

## brajesh31-dev / github

| Archive | SHA-256 | npm shasum (SHA-1) |
| --- | --- | --- |
| `brajesh31-dev-ink-impact-beat-stack-0.1.0.tgz` | `5a03da14bf13bf92152879e25569e6ff5e5a92f93297f1f316b45926561a259c` | `a82a39ea29fe76fceba68bee0e9869d3f9b027c6` |
| `brajesh31-dev-ink-impact-imprint-pick-0.1.0.tgz` | `be1d4013612fb4fd63999709794b04c40c0c80779c63aa12b03ae9365f50aebe` | `b7722ebabe5e85992389ef96a519dc1ca5e98b12` |
| `brajesh31-dev-ink-impact-ink-fold-0.1.0.tgz` | `e95edb217a1cea5a85e1e639f4113c7f1d228a5b432fdfd6ff54a928566be1fe` | `da58df85345e9f00e644db146c875a29f3e3e9cd` |
| `brajesh31-dev-ink-impact-ink-pagination-0.1.0.tgz` | `1be87b667b8ae43ec79fc5e53b046ca3e09729af3545d4681f768e3aca7ab5ab` | `4f60923541b5af2962079a2ff430a415ca1c5dd0` |
| `brajesh31-dev-ink-impact-ink-rating-0.1.0.tgz` | `b150e4c7851074c1d4d93a7a2e73989aba4825ee095d19ee25d9fe7a6e7b4b7a` | `3abe856805dca2e0ffff8ba303b3241fe2812c07` |
| `brajesh31-dev-ink-impact-ink-splitter-0.1.0.tgz` | `9a4f1b43c46fd3a178b5620e01b1bb4f74e2a12f76d08d8fb4e5e48ef5a0ab79` | `15dda3a2e807cb48bb7da7225629f3e15d7f6605` |
| `brajesh31-dev-ink-impact-ink-typewriter-0.1.0.tgz` | `9c21f93677f08dd28515d671b6c01f894b2f620099a9625c5a64322cc3a7144e` | `f7c45854f5e25acfdbff63a8632be551b55dd96a` |
| `brajesh31-dev-ink-impact-ink-vector-pad-0.1.0.tgz` | `f3260db95b6716242c503443b6e14a2cccde18eead4c2e838182366da5760567` | `4ad3d2d3a288ee5bdb71c4dfb068bb49af22fe8b` |
| `brajesh31-dev-ink-impact-ink-window-0.1.0.tgz` | `b2821c75612ebde78db36abcefc0660a948510aa5c077f773f0b0c1626af92f3` | `deaf3248ddf8762c7dfdc5323287cf61b09f2c73` |
| `brajesh31-dev-ink-impact-panel-order-0.1.0.tgz` | `0e946aaae3e1561802c60218108f85559abf1b4ee9761b5a77b5ac84d0fb0ed2` | `9339c775eb55566fef154758895bed195e415541` |
| `brajesh31-dev-ink-impact-pressure-type-0.1.0.tgz` | `86a8e3bd1ecba9124327bf3ba07987525eff5de212f83d906fbd80c53b638d37` | `3e4428763654871a698a9e2d6f846b846bf5fbdc` |
| `brajesh31-dev-ink-impact-snap-clack-0.1.0.tgz` | `501c35fcee30fdef92bb43e891f36b8bcf0eb08cfdbbd962b320728afe8eba94` | `833ef95b6fa5fa7e19b48f33e3bdf70a50f62e5e` |
| `brajesh31-dev-ink-impact-stamp-confirm-0.1.0.tgz` | `44d1029be47757a750a5f7f01ba582c77e0c6313f84b8459ee6a2cb652a8982a` | `0e24b5c78efc4cba1e7a7f77be1e9aa09783e6fd` |
| `brajesh31-dev-ink-impact-sweep-type-0.1.0.tgz` | `a771af773797a9d26f191bdc6110385f2e1ad7836d012936f2f0c5b3b4b706f1` | `9f992fea5cbd0f861f03fa775addd4124fff3c4e` |
| `brajesh31-dev-ink-impact-ui-0.1.0.tgz` | `e4f08da95365b58e24004daee05325c7a637b2be24e8ceb782eed5c021020905` | `b9a84d6a6c8bdf0e58806baaceadd863d407cb8a` |

## brajesh31-dev / npm

| Archive | SHA-256 | npm shasum (SHA-1) |
| --- | --- | --- |
| `brajesh31-dev-ink-impact-beat-stack-0.1.0.tgz` | `09e09d46724c7d6e757fb1653434330a0c9057b264adf89de0bc484d93df7ba6` | `551ffb5c96e44dcc61abb6619e003d2e20de13c3` |
| `brajesh31-dev-ink-impact-imprint-pick-0.1.0.tgz` | `0c7ddb28d28a25607e428a1e688a65430aeb6e5ad41e6b8e6689b9ee40ecf5b2` | `81f6573499f87cc0105f827cc7867a9908ca6b08` |
| `brajesh31-dev-ink-impact-ink-fold-0.1.0.tgz` | `0ba678a7fcfa6307ba2cd9e98805297b44605eb8e5f1f80c64ad9d645c3bf80b` | `e7268293c3dd01a86cf7b8509c2afd6becc80c2c` |
| `brajesh31-dev-ink-impact-ink-pagination-0.1.0.tgz` | `86bda26ab9f6d46d7311ad530e18b2dcc14385665059e3eff6bf9b84a4d1bec4` | `7fce86578ab7e40fd17b2bbc880f70ae2281312e` |
| `brajesh31-dev-ink-impact-ink-rating-0.1.0.tgz` | `44198c94afc2889187031e3318fed95107f72d881dd411009e11326fa2869404` | `26255a3309d9d8ee21adfa9490f8c5ed479e25e2` |
| `brajesh31-dev-ink-impact-ink-splitter-0.1.0.tgz` | `cba9d3ef16e512f3e2b33c5b7d780f996d97cdf12b5251bbaec68d747ced44bb` | `c1f22e6fd8d080ae7e5f66254fc3bcbeda80dcff` |
| `brajesh31-dev-ink-impact-ink-typewriter-0.1.0.tgz` | `c91b73886a0d5633453ad2178635a2683b1d4717617734fe722872e259791da4` | `da673c33ea07956ce41b67804de66fe23a1d9736` |
| `brajesh31-dev-ink-impact-ink-vector-pad-0.1.0.tgz` | `68ce7f50056af20be5fc643874d1ee485f50a19c9d0627b5343a479c99efd03b` | `09b4b47781b9288f8b2782f92c432ec0db355e6d` |
| `brajesh31-dev-ink-impact-ink-window-0.1.0.tgz` | `6265a237f4868c7ec9b0992667cc65980550b11fcbf5a677aef5d3af347145ef` | `691f3b0b5b59aef1bd667cc28eb4ac7cca08546d` |
| `brajesh31-dev-ink-impact-panel-order-0.1.0.tgz` | `2d2161c6a0f08a10faf574387f512011f3e76e54c46505879ac1c80387a869bb` | `0b2206c8e36d0e42f60319f5154a5c3f39c925b2` |
| `brajesh31-dev-ink-impact-pressure-type-0.1.0.tgz` | `b8b9f9ddb0b62ad6e10f462518fe926cf3b68543f00e05fb4611c7f33fe5a6a7` | `472ae92031701a05e8c1df0798e902b7f27559d6` |
| `brajesh31-dev-ink-impact-snap-clack-0.1.0.tgz` | `31ac450b5bded40d48f7741f4550b3c9cd8be081bc0eb560d0975faa54a4f93d` | `87e049843917d90dfe8d24efce2bbe0e78ceae1c` |
| `brajesh31-dev-ink-impact-stamp-confirm-0.1.0.tgz` | `36328bd897ff173e90331a09692e96d4a5addf4a9b88293120e0fb674a6438a2` | `bf112c09721066e39e770e85b308e471c03a7da2` |
| `brajesh31-dev-ink-impact-sweep-type-0.1.0.tgz` | `ae0c83d803357818bef32077a7a8587dc84af348aec62fa8a4405c1b370abd75` | `894ba24c04ca83cb48ce2e16d1f18129cf5fdb44` |
| `brajesh31-dev-ink-impact-ui-0.1.0.tgz` | `5344d0a20ce4721f76e776f1be5f0f92ad7da25679057774bbef7d6b76318159` | `2890989ec9f2a0810664c9d93832fb7cc9cfff76` |

## brajesh31 / npm

| Archive | SHA-256 | npm shasum (SHA-1) |
| --- | --- | --- |
| `brajesh31-ink-impact-beat-stack-0.1.0.tgz` | `2e03fef1eb523c93d83c360e7d3cea8bf386dd4e126010568ce6f11e8b7f69ab` | `24e93c68ce5ebd26150fbad5f786a67256411672` |
| `brajesh31-ink-impact-imprint-pick-0.1.0.tgz` | `0f89b7e07aea12f10995e07fe93602ff89b6bd3597c6643493937348c34280b8` | `d3608f70d3b301127a07a00f753c920b7d0ca274` |
| `brajesh31-ink-impact-ink-fold-0.1.0.tgz` | `d261758adc3d06c085217995cc068465a33c387e46e4c24fe0f7087fb6fb870d` | `b409731e6251041cef607a058ffd9d2a5e21ba15` |
| `brajesh31-ink-impact-ink-pagination-0.1.0.tgz` | `47ed8cc3156fb8d1b3760a0b4a8f61c484fbfa2640022eb2250551d7e01e0fb1` | `98cd482eb021a63e03f4609781afe29f486be965` |
| `brajesh31-ink-impact-ink-rating-0.1.0.tgz` | `74f368fdb728370b27c7ef22183e34cbd3acd5915a8fba36c6f727b3504f0f4f` | `ffef735be1537e351cb05df5401f4a0a0347886e` |
| `brajesh31-ink-impact-ink-splitter-0.1.0.tgz` | `41b25552665aa8ee94b1c0d03efd3e5f1b3df0dd217e9a73ef63548f5c689d92` | `f7790c55ff703a0a96f9a63028501c922ccb61c2` |
| `brajesh31-ink-impact-ink-typewriter-0.1.0.tgz` | `a1936f8f63492e72b5d30f53e90f67a405cd6813536312457ffc81df26c9a19d` | `319df6b236b4f2fdd2a79bec2f2129007bf5dda4` |
| `brajesh31-ink-impact-ink-vector-pad-0.1.0.tgz` | `4c11f338ce53dd589f91f122a1685536e353ed09e3d2062539f9e2869668b0b2` | `72f85e6f1cfcb9095cdead14879f23669207fc4a` |
| `brajesh31-ink-impact-ink-window-0.1.0.tgz` | `4be36170169567f65fe1cdaeef9e9f54adbbd79f495e483ef6408cfb34807cd5` | `618f4eeff8a923c8d10442ff6d60675c7895407a` |
| `brajesh31-ink-impact-panel-order-0.1.0.tgz` | `45deedad872e54fc730b82da15ad638af0dbbe2e1af6dde164449c84e6a404d1` | `521e71445bb1fde03a56c1c9e836a9a7b7e62e67` |
| `brajesh31-ink-impact-pressure-type-0.1.0.tgz` | `dce6ad07a1fcd4c8c450f59d0808058973475013efad7e22c13677e864ec3850` | `6a487c11ed71230640584e79ed6b7c6ef451aeee` |
| `brajesh31-ink-impact-snap-clack-0.1.0.tgz` | `467e959c309ce2ca8cfed203afae59cf7888f1700f8124b59e00ce5336073d0c` | `713ec670f5de6c86c2ddd7fd8085f0951da4c3e7` |
| `brajesh31-ink-impact-stamp-confirm-0.1.0.tgz` | `311b527ae22e1225a373c2225ebcd66745793396ca90433eca63b4fad454e8b6` | `7a9bac208aa0007676af5c27a98290c4d8176c02` |
| `brajesh31-ink-impact-sweep-type-0.1.0.tgz` | `daf9fafae7bda28b5291c63f4844479c31c4124d6d7e32f8b1b9343a4600e998` | `fcd2a7565c54a73d317810058104568c39b80e0e` |
| `brajesh31-ink-impact-ui-0.1.0.tgz` | `0b656c5ab16833f6f86d05a2e6e72b9babc01cbdb231d0fac964269277265ff9` | `def9fc9bf05bf07aac2150f342b27b782061f790` |


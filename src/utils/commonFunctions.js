import {
  CosmosIconDark,
  CosmosIconLight,
  LiteCoinIcon,
  BinanceIcon,
  AvaxIcon,
  BCHIcon,
  ArkeoIcon,
  OptimismIcon,
  PolygonIcon,
  DogeCoinIcon,
  EthereumIcon,
  BitcoinIcon,
  OsmosisIcon,
  ThorchainIcon,
  DefaultIcon,
  PolkadotIcon,
  SolIcon,
  EthereumClassicIcon,
  CardanoIcon,
  BaseIcon,
  ArbitrumIcon,
  AptosIcon,
  CeloIcon,
  ZKSyncIcon,
  FtmIcon,
  InjIcon,
  KavaIcon,
  LineaIcon,
  MantleIcon,
  NearIcon,
  SeiIcon,
  SuiIcon,
  XdaiIcon,
  TaoIcon,
  AgoricIcon,
  AkashIcon,
  AlloraIcon,
  BabylonIcon,
  BeraIcon,
  TrxIcon,
  CereIcon,
  CheqdIcon,
  CroIcon,
  DashIcon,
  DymIcon,
  ErowanIcon,
  EvmosIcon,
  FilIcon,
  FlareIcon,
  FlowIcon,
  FuseIcon,
  GlmrIcon,
  HbarIcon,
  HoprIcon,
  ImxIcon,
  InitiaIcon,
  JackalIcon,
  JunoIcon,
  KlayIcon,
  MantaIcon,
} from "../assets";

// TO DO - Replace Osmosis logo

export const getServiceIconPath = (serviceName = "", isDarkMode = false) => {
  const lowerName = serviceName.toLowerCase();

  if (lowerName.includes("gaia-mainnet")) {
    return isDarkMode ? CosmosIconDark : CosmosIconLight;
  }

  if (lowerName.includes("arkeo")) {
    return ArkeoIcon;
  } else if (lowerName.includes("avax")) {
    return AvaxIcon;
  } else if (lowerName.includes("bch")) {
    return BCHIcon;
  } else if (lowerName.includes("bnb") || lowerName.includes("bsc")) {
    return BinanceIcon;
  } else if (lowerName.includes("btc") || lowerName.includes("bitcoin")) {
    return BitcoinIcon;
  } else if (lowerName.includes("cardano")) {
    return CardanoIcon;
  } else if (lowerName.includes("doge")) {
    return DogeCoinIcon;
  } else if (lowerName.includes("etc")) {
    return EthereumClassicIcon;
  } else if (lowerName.includes("eth")) {
    return EthereumIcon;
  } else if (lowerName.includes("ltc")) {
    return LiteCoinIcon;
  } else if (lowerName.includes("optimism")) {
    return OptimismIcon;
  } else if (lowerName.includes("osmosis")) {
    return OsmosisIcon;
  } else if (lowerName.includes("polkadot")) {
    return PolkadotIcon;
  } else if (lowerName.includes("polygon")) {
    return PolygonIcon;
  } else if (lowerName.includes("sol")) {
    return SolIcon;
  } else if (lowerName.includes("thorchain")) {
    return ThorchainIcon;
  } else if (lowerName.includes("base")) {
    return BaseIcon;
  } else if (lowerName.includes("arbitrum")) {
    return ArbitrumIcon;
  } else if (lowerName.includes("aptos")) {
    return AptosIcon;
  } else if (lowerName.includes("celo")) {
    return CeloIcon;
  } else if (lowerName.includes("zksync")) {
    return ZKSyncIcon;
  } else if (lowerName.includes("ftm")) {
    return FtmIcon;
  } else if (lowerName.includes("inj")) {
    return InjIcon;
  } else if (lowerName.includes("kava")) {
    return KavaIcon;
  } else if (lowerName.includes("linea")) {
    return LineaIcon;
  } else if (lowerName.includes("mantle")) {
    return MantleIcon;
  } else if (lowerName.includes("near")) {
    return NearIcon;
  } else if (lowerName.includes("sei")) {
    return SeiIcon;
  } else if (lowerName.includes("sui")) {
    return SuiIcon;
  } else if (lowerName.includes("xdai")) {
    return XdaiIcon;
  } else if (lowerName.includes("tao")) {
    return TaoIcon;
  } else if (lowerName.includes("agoric")) {
    return AgoricIcon;
  } else if (lowerName.includes("akash")) {
    return AkashIcon;
  } else if (lowerName.includes("allora")) {
    return AlloraIcon;
  } else if (lowerName.includes("babylon")) {
    return BabylonIcon;
  } else if (lowerName.includes("bera")) {
    return BeraIcon;
  } else if (lowerName.includes("trx")) {
    return TrxIcon;
  } else if (lowerName.includes("cere")) {
    return CereIcon;
  } else if (lowerName.includes("cheqd")) {
    return CheqdIcon;
  } else if (lowerName.includes("cro")) {
    return CroIcon;
  } else if (lowerName.includes("dash")) {
    return DashIcon;
  } else if (lowerName.includes("dym")) {
    return DymIcon;
  } else if (lowerName.includes("erowan")) {
    return ErowanIcon;
  } else if (lowerName.includes("evmos")) {
    return EvmosIcon;
  } else if (lowerName.includes("fil")) {
    return FilIcon;
  } else if (lowerName.includes("flare")) {
    return FlareIcon;
  } else if (lowerName.includes("flow")) {
    return FlowIcon;
  } else if (lowerName.includes("fuse")) {
    return FuseIcon;
  } else if (lowerName.includes("glmr")) {
    return GlmrIcon;
  } else if (lowerName.includes("hbar")) {
    return HbarIcon;
  } else if (lowerName.includes("hopr")) {
    return HoprIcon;
  } else if (lowerName.includes("imx")) {
    return ImxIcon;
  } else if (lowerName.includes("initia")) {
    return InitiaIcon;
  } else if (lowerName.includes("jackal")) {
    return JackalIcon;
  } else if (lowerName.includes("juno")) {
    return JunoIcon;
  } else if (lowerName.includes("klay")) {
    return KlayIcon;
  } else if (lowerName.includes("manta")) {
    return MantaIcon;
  }

  return DefaultIcon;
};

export const secondsToTimeObject = (totalSeconds) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return { hours, minutes, seconds };
};

export const last4 = (str) =>
  str && str.length > 4 ? `…${str.slice(-4)}` : str || "";

export const autoHideCallsColumn = (cols, typeFilter) =>
  typeFilter === "SUBSCRIPTION"
    ? cols.filter((c) => c.field !== "callsSubmitted")
    : cols;

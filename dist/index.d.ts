import * as React from 'react';
import React__default, { ComponentType, FC } from 'react';
import { ViewStyle } from 'react-native';

interface RNIconProps$1 {
    color?: string;
    size?: number;
    style?: ViewStyle;
}
interface RNIconAvatarProps$2 {
    Icon?: ComponentType<RNIconProps$1>;
    background?: string;
    color?: string;
    iconMultiple?: number;
    iconStyle?: ViewStyle;
    shape?: 'circle' | 'square';
    size: number;
    style?: ViewStyle;
}
interface RNIconCombineProps$1 extends RNIconProps$1 {
    Icon?: ComponentType<RNIconProps$1> | ComponentType<RNIconAvatarProps$2>;
    Text?: ComponentType<RNIconProps$1>;
    color?: string;
    extra?: string;
    extraStyle?: ViewStyle;
    iconProps?: Partial<RNIconAvatarProps$2>;
    inverse?: boolean;
    showLogo?: boolean;
    showText?: boolean;
    size?: number;
    spaceMultiple?: number;
    style?: ViewStyle;
    textMultiple?: number;
}

interface RNIconAvatarProps$1 {
    Icon?: React__default.ComponentType<RNIconProps$1>;
    background?: string;
    color?: string;
    iconMultiple?: number;
    iconStyle?: ViewStyle;
    shape?: 'circle' | 'square';
    size: number;
    style?: ViewStyle;
}
declare const RNIconAvatar: React__default.NamedExoticComponent<RNIconAvatarProps$1>;

declare const RNIconCombine: React__default.NamedExoticComponent<RNIconCombineProps$1>;

type RNModelIconType = FC<RNIconProps$1 & any> & {
    Avatar: FC<any>;
    Brand?: FC<RNIconProps$1 & any>;
    BrandColor?: FC<RNIconProps$1 & any>;
    Color?: FC<RNIconProps$1 & any>;
    Combine?: FC<any>;
    Text?: FC<RNIconProps$1 & any>;
};
interface RNModelMapping {
    Icon: RNModelIconType;
    keywords: string[];
    props?: any;
}
declare const rnModelMappings: RNModelMapping[];

interface RNModelIconProps {
    model?: string;
    shape?: 'circle' | 'square';
    size?: number;
    style?: ViewStyle;
    type?: 'avatar' | 'mono' | 'color' | 'combine' | 'combine-color';
}
declare const RNModelIcon: React__default.NamedExoticComponent<RNModelIconProps>;

interface RNModelTagProps {
    model: string;
    size?: number;
    style?: ViewStyle;
    textStyle?: ViewStyle;
    type?: 'color' | 'mono';
}
declare const RNModelTag: React__default.NamedExoticComponent<RNModelTagProps>;

interface RNProviderCombineProps {
    provider?: string;
    size?: number;
    style?: ViewStyle;
    type?: 'mono' | 'color';
}
declare const RNProviderCombineMain: React__default.NamedExoticComponent<RNProviderCombineProps>;

type RNProviderIconType = FC<RNIconProps$1 & any> & {
    Avatar: FC<Omit<RNIconAvatarProps$2, 'Icon'> & any>;
    Brand?: FC<RNIconProps$1 & any>;
    BrandColor?: FC<RNIconProps$1 & any>;
    Color?: FC<RNIconProps$1 & any>;
    Combine?: FC<Omit<RNIconCombineProps$1, 'Icon' | 'Text'> & any>;
    Text?: FC<RNIconProps$1 & any>;
};
interface RNProviderMapping {
    Combine?: FC<{
        size: number;
        type: 'color' | 'mono';
    }>;
    Icon: RNProviderIconType;
    combineMultiple?: number;
    keywords: string[];
    props?: any;
}
declare const rnProviderMappings: RNProviderMapping[];

declare enum RNModelProvider {
    Ai21 = "ai21",
    Ai302 = "ai302",
    Ai360 = "ai360",
    AiHubMix = "aihubmix",
    Anthropic = "anthropic",
    Azure = "azure",
    AzureAI = "azureai",
    Baichuan = "baichuan",
    Bedrock = "bedrock",
    BurnCloud = "burncloud",
    Cloudflare = "cloudflare",
    Cohere = "cohere",
    DeepSeek = "deepseek",
    Doubao = "Doubao",
    Fal = "fal",
    FireworksAI = "fireworksai",
    GiteeAI = "giteeai",
    Github = "github",
    Google = "google",
    Groq = "groq",
    Higress = "higress",
    HuggingFace = "huggingface",
    Hunyuan = "hunyuan",
    InfiniAI = "infiniai",
    InternLM = "internlm",
    Jina = "jina",
    LmStudio = "lmstudio",
    LobeHub = "lobehub",
    Minimax = "minimax",
    Mistral = "mistral",
    ModelScope = "modelscope",
    Moonshot = "moonshot",
    Novita = "novita",
    Nvidia = "nvidia",
    Ollama = "ollama",
    OpenAI = "openai",
    OpenRouter = "openrouter",
    PPIO = "ppio",
    Perplexity = "perplexity",
    Player2 = "Player2",
    Qiniu = "qiniu",
    Qwen = "qwen",
    SambaNova = "sambanova",
    Search1API = "search1api",
    SenseNova = "sensenova",
    SiliconCloud = "siliconcloud",
    Spark = "spark",
    Stepfun = "stepfun",
    Taichu = "taichu",
    TencentCloud = "tencentcloud",
    TogetherAI = "togetherai",
    Upstage = "upstage",
    V0 = "v0",
    VLLM = "vllm",
    VertexAI = "vertexai",
    Volcengine = "volcengine",
    Wenxin = "wenxin",
    XAI = "xai",
    Xinference = "xinference",
    ZeroOne = "zeroone",
    ZhiPu = "zhipu"
}

interface RNProviderIconProps {
    forceMono?: boolean;
    provider?: string;
    shape?: 'circle' | 'square';
    size?: number;
    style?: ViewStyle;
    type?: 'avatar' | 'mono' | 'color' | 'combine' | 'combine-color';
}
declare const RNProviderIcon: React__default.NamedExoticComponent<RNProviderIconProps>;

type AvatarProps$3J = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3J: React__default.NamedExoticComponent<AvatarProps$3J>;

declare const Icon$as: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3t extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3u: React__default.NamedExoticComponent<CombineProps$3t>;

declare const Icon$ar: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$aq: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3K = typeof Icon$ar & {
    Avatar: typeof Avatar$3J;
    Color: typeof Icon$as;
    Combine: typeof Combine$3u;
    Text: typeof Icon$aq;
    colorPrimary: string;
    title: string;
};
declare const Icons$3J: CompoundedIcon$3K;

type AvatarProps$3I = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3I: React__default.NamedExoticComponent<AvatarProps$3I>;

declare const Icon$ap: React__default.NamedExoticComponent<RNIconProps$1>;

type CombineProps$3s = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$3t: React__default.NamedExoticComponent<CombineProps$3s>;

declare const Icon$ao: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$an: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3J = typeof Icon$ao & {
    Avatar: typeof Avatar$3I;
    Color: typeof Icon$ap;
    Combine: typeof Combine$3t;
    Text: typeof Icon$an;
    colorPrimary: string;
    title: string;
};
declare const Icons$3I: CompoundedIcon$3J;

type AvatarProps$3H = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3H: React__default.NamedExoticComponent<AvatarProps$3H>;

type CombineProps$3r = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$3s: React__default.NamedExoticComponent<CombineProps$3r>;

declare const Icon$am: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$al: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3I = typeof Icon$am & {
    Avatar: typeof Avatar$3H;
    Combine: typeof Combine$3s;
    Text: typeof Icon$al;
    colorPrimary: string;
    title: string;
};
declare const Icons$3H: CompoundedIcon$3I;

type AvatarProps$3G = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3G: React__default.NamedExoticComponent<AvatarProps$3G>;

declare const Icon$ak: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$aj: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3q extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type: 'mono' | 'color';
}
declare const Combine$3r: React__default.NamedExoticComponent<CombineProps$3q>;

declare const Icon$ai: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3H = typeof Icon$ai & {
    Avatar: typeof Avatar$3G;
    Brand: typeof Icon$ak;
    BrandColor: typeof Icon$aj;
    Combine: typeof Combine$3r;
    Text: typeof Icon$ak;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$3G: CompoundedIcon$3H;

type AvatarProps$3F = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3F: React__default.NamedExoticComponent<AvatarProps$3F>;

declare const Icon$ah: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3p extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3q: React__default.NamedExoticComponent<CombineProps$3p>;

declare const Icon$ag: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$af: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3G = typeof Icon$ag & {
    Avatar: typeof Avatar$3F;
    Color: typeof Icon$ah;
    Combine: typeof Combine$3q;
    Text: typeof Icon$af;
    colorPrimary: string;
    title: string;
};
declare const Icons$3F: CompoundedIcon$3G;

type AvatarProps$3E = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3E: React__default.NamedExoticComponent<AvatarProps$3E>;

declare const Icon$ae: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3o extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3p: React__default.NamedExoticComponent<CombineProps$3o>;

declare const Icon$ad: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$ac: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3F = typeof Icon$ad & {
    Avatar: typeof Avatar$3E;
    Color: typeof Icon$ae;
    Combine: typeof Combine$3p;
    Text: typeof Icon$ac;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$3E: CompoundedIcon$3F;

type AvatarProps$3D = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3D: React__default.NamedExoticComponent<AvatarProps$3D>;

declare const Icon$ab: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3n extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3o: React__default.NamedExoticComponent<CombineProps$3n>;

declare const Icon$aa: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$a9: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3E = typeof Icon$aa & {
    Avatar: typeof Avatar$3D;
    Color: typeof Icon$ab;
    Combine: typeof Combine$3o;
    Text: typeof Icon$a9;
    colorPrimary: string;
    title: string;
};
declare const Icons$3D: CompoundedIcon$3E;

type AvatarProps$3C = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3C: React__default.NamedExoticComponent<AvatarProps$3C>;

declare const Icon$a8: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3m extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3n: React__default.NamedExoticComponent<CombineProps$3m>;

declare const Icon$a7: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$a6: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3D = typeof Icon$a7 & {
    Avatar: typeof Avatar$3C;
    Color: typeof Icon$a8;
    Combine: typeof Combine$3n;
    Text: typeof Icon$a6;
    colorPrimary: string;
    title: string;
};
declare const Icons$3C: CompoundedIcon$3D;

type AvatarProps$3B = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3B: React__default.NamedExoticComponent<AvatarProps$3B>;

declare const Icon$a5: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3l extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3m: React__default.NamedExoticComponent<CombineProps$3l>;

declare const Icon$a4: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$a3: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3C = typeof Icon$a4 & {
    Avatar: typeof Avatar$3B;
    Color: typeof Icon$a5;
    Combine: typeof Combine$3m;
    Text: typeof Icon$a3;
    colorPrimary: string;
    title: string;
};
declare const Icons$3B: CompoundedIcon$3C;

type AvatarProps$3A = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3A: React__default.NamedExoticComponent<AvatarProps$3A>;

declare const Icon$a2: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3k extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3l: React__default.NamedExoticComponent<CombineProps$3k>;

declare const Icon$a1: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$a0: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3B = typeof Icon$a1 & {
    Avatar: typeof Avatar$3A;
    Color: typeof Icon$a2;
    Combine: typeof Combine$3l;
    Text: typeof Icon$a0;
    colorPrimary: string;
    title: string;
};
declare const Icons$3A: CompoundedIcon$3B;

type AvatarProps$3z = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3z: React__default.NamedExoticComponent<AvatarProps$3z>;

type CombineProps$3j = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$3k: React__default.NamedExoticComponent<CombineProps$3j>;

declare const Icon$9$: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9_: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3A = typeof Icon$9$ & {
    Avatar: typeof Avatar$3z;
    Combine: typeof Combine$3k;
    Text: typeof Icon$9_;
    colorPrimary: string;
    title: string;
};
declare const Icons$3z: CompoundedIcon$3A;

type AvatarProps$3y = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3y: React__default.NamedExoticComponent<AvatarProps$3y>;

declare const Icon$9Z: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9Y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9X: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9W: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9V: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9U: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3z = typeof Icon$9W & {
    Avatar: typeof Avatar$3y;
    Brand: typeof Icon$9Y;
    BrandColor: typeof Icon$9Z;
    Color: typeof Icon$9X;
    Text: typeof Icon$9V;
    TextCn: typeof Icon$9U;
    colorPrimary: string;
    title: string;
};
declare const Icons$3y: CompoundedIcon$3z;

type AvatarProps$3x = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3x: React__default.NamedExoticComponent<AvatarProps$3x>;

declare const Icon$9T: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3i extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3j: React__default.NamedExoticComponent<CombineProps$3i>;

declare const Icon$9S: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9R: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9Q: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3y = typeof Icon$9S & {
    Avatar: typeof Avatar$3x;
    Color: typeof Icon$9T;
    Combine: typeof Combine$3j;
    Text: typeof Icon$9R;
    TextCn: typeof Icon$9Q;
    colorPrimary: string;
    title: string;
};
declare const Icons$3x: CompoundedIcon$3y;

type AvatarProps$3w = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3w: React__default.NamedExoticComponent<AvatarProps$3w>;

declare const Icon$9P: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9O: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9N: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9M: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9L: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9K: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3x = typeof Icon$9M & {
    Avatar: typeof Avatar$3w;
    Brand: typeof Icon$9O;
    BrandColor: typeof Icon$9P;
    Color: typeof Icon$9N;
    Text: typeof Icon$9L;
    TextCn: typeof Icon$9K;
    colorPrimary: string;
    title: string;
};
declare const Icons$3w: CompoundedIcon$3x;

type AvatarProps$3v = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3v: React__default.NamedExoticComponent<AvatarProps$3v>;

declare const Icon$9J: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9I: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3w = typeof Icon$9J & {
    Avatar: typeof Avatar$3v;
    Text: typeof Icon$9I;
    colorPrimary: string;
    title: string;
};
declare const Icons$3v: CompoundedIcon$3w;

type AvatarProps$3u = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3u: React__default.NamedExoticComponent<AvatarProps$3u>;

declare const Icon$9H: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3h extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3i: React__default.NamedExoticComponent<CombineProps$3h>;

declare const Icon$9G: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9F: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3v = typeof Icon$9G & {
    Avatar: typeof Avatar$3u;
    Color: typeof Icon$9H;
    Combine: typeof Combine$3i;
    Text: typeof Icon$9F;
    colorPrimary: string;
    title: string;
};
declare const Icons$3u: CompoundedIcon$3v;

type AvatarProps$3t = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3t: React__default.NamedExoticComponent<AvatarProps$3t>;

declare const Icon$9E: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3g extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3h: React__default.NamedExoticComponent<CombineProps$3g>;

declare const Icon$9D: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9C: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3u = typeof Icon$9D & {
    Avatar: typeof Avatar$3t;
    Color: typeof Icon$9E;
    Combine: typeof Combine$3h;
    Text: typeof Icon$9C;
    colorPrimary: string;
    title: string;
};
declare const Icons$3t: CompoundedIcon$3u;

type AvatarProps$3s = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3s: React__default.NamedExoticComponent<AvatarProps$3s>;

declare const Icon$9B: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3f extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3g: React__default.NamedExoticComponent<CombineProps$3f>;

declare const Icon$9A: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9z: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3t = typeof Icon$9A & {
    Avatar: typeof Avatar$3s;
    Color: typeof Icon$9B;
    Combine: typeof Combine$3g;
    Text: typeof Icon$9z;
    colorPrimary: string;
    title: string;
};
declare const Icons$3s: CompoundedIcon$3t;

type AvatarProps$3r = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3r: React__default.NamedExoticComponent<AvatarProps$3r>;

declare const Icon$9y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9x: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9w: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3e extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3f: React__default.NamedExoticComponent<CombineProps$3e>;

declare const Icon$9v: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9u: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3s = typeof Icon$9v & {
    Avatar: typeof Avatar$3r;
    Brand: typeof Icon$9x;
    BrandColor: typeof Icon$9y;
    Color: typeof Icon$9w;
    Combine: typeof Combine$3f;
    Text: typeof Icon$9u;
    colorPrimary: string;
    title: string;
};
declare const Icons$3r: CompoundedIcon$3s;

type AvatarProps$3q = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3q: React__default.NamedExoticComponent<AvatarProps$3q>;

declare const Icon$9t: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3d extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3e: React__default.NamedExoticComponent<CombineProps$3d>;

declare const Icon$9s: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9r: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3r = typeof Icon$9s & {
    Avatar: typeof Avatar$3q;
    Color: typeof Icon$9t;
    Combine: typeof Combine$3e;
    Text: typeof Icon$9r;
    colorPrimary: string;
    title: string;
};
declare const Icons$3q: CompoundedIcon$3r;

type AvatarProps$3p = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3p: React__default.NamedExoticComponent<AvatarProps$3p>;

declare const Icon$9q: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3c extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3d: React__default.NamedExoticComponent<CombineProps$3c>;

declare const Icon$9p: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9o: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3q = typeof Icon$9p & {
    Avatar: typeof Avatar$3p;
    Color: typeof Icon$9q;
    Combine: typeof Combine$3d;
    Text: typeof Icon$9o;
    colorPrimary: string;
    title: string;
};
declare const Icons$3p: CompoundedIcon$3q;

type AvatarProps$3o = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3o: React__default.NamedExoticComponent<AvatarProps$3o>;

declare const Icon$9n: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3b extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3c: React__default.NamedExoticComponent<CombineProps$3b>;

declare const Icon$9m: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9l: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3p = typeof Icon$9m & {
    Avatar: typeof Avatar$3o;
    Color: typeof Icon$9n;
    Combine: typeof Combine$3c;
    Text: typeof Icon$9l;
    colorPrimary: string;
    title: string;
};
declare const Icons$3o: CompoundedIcon$3p;

type AvatarProps$3n = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3n: React__default.NamedExoticComponent<AvatarProps$3n>;

type CombineProps$3a = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$3b: React__default.NamedExoticComponent<CombineProps$3a>;

declare const Icon$9k: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9j: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3o = typeof Icon$9k & {
    Avatar: typeof Avatar$3n;
    Combine: typeof Combine$3b;
    Text: typeof Icon$9j;
    colorPrimary: string;
    title: string;
};
declare const Icons$3n: CompoundedIcon$3o;

type AvatarProps$3m = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3m: React__default.NamedExoticComponent<AvatarProps$3m>;

declare const Icon$9i: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$39 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3a: React__default.NamedExoticComponent<CombineProps$39>;

declare const Icon$9h: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9g: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3n = typeof Icon$9h & {
    Avatar: typeof Avatar$3m;
    Color: typeof Icon$9i;
    Combine: typeof Combine$3a;
    Text: typeof Icon$9g;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$3m: CompoundedIcon$3n;

type AvatarProps$3l = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3l: React__default.NamedExoticComponent<AvatarProps$3l>;

declare const Icon$9f: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9e: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9d: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9c: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9b: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$9a: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3m = typeof Icon$9c & {
    Avatar: typeof Avatar$3l;
    Brand: typeof Icon$9e;
    BrandColor: typeof Icon$9f;
    Color: typeof Icon$9d;
    Text: typeof Icon$9b;
    TextCn: typeof Icon$9a;
    colorPrimary: string;
    title: string;
};
declare const Icons$3l: CompoundedIcon$3m;

type AvatarProps$3k = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3k: React__default.NamedExoticComponent<AvatarProps$3k>;

declare const Icon$99: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$38 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$39: React__default.NamedExoticComponent<CombineProps$38>;

declare const Icon$98: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$97: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3l = typeof Icon$98 & {
    Avatar: typeof Avatar$3k;
    Color: typeof Icon$99;
    Combine: typeof Combine$39;
    Text: typeof Icon$97;
    colorPrimary: string;
    title: string;
};
declare const Icons$3k: CompoundedIcon$3l;

type AvatarProps$3j = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3j: React__default.NamedExoticComponent<AvatarProps$3j>;

type CombineProps$37 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$38: React__default.NamedExoticComponent<CombineProps$37>;

declare const Icon$96: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$95: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3k = typeof Icon$96 & {
    Avatar: typeof Avatar$3j;
    Combine: typeof Combine$38;
    Text: typeof Icon$95;
    colorPrimary: string;
    title: string;
};
declare const Icons$3j: CompoundedIcon$3k;

type AvatarProps$3i = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3i: React__default.NamedExoticComponent<AvatarProps$3i>;

declare const Icon$94: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$36 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$37: React__default.NamedExoticComponent<CombineProps$36>;

declare const Icon$93: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$92: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3j = typeof Icon$93 & {
    Avatar: typeof Avatar$3i;
    Color: typeof Icon$94;
    Combine: typeof Combine$37;
    Text: typeof Icon$92;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$3i: CompoundedIcon$3j;

type AvatarProps$3h = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3h: React__default.NamedExoticComponent<AvatarProps$3h>;

declare const Icon$91: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$35 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$36: React__default.NamedExoticComponent<CombineProps$35>;

declare const Icon$90: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8$: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3i = typeof Icon$90 & {
    Avatar: typeof Avatar$3h;
    Color: typeof Icon$91;
    Combine: typeof Combine$36;
    Text: typeof Icon$8$;
    colorPrimary: string;
    title: string;
};
declare const Icons$3h: CompoundedIcon$3i;

type AvatarProps$3g = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3g: React__default.NamedExoticComponent<AvatarProps$3g>;

type CombineProps$34 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$35: React__default.NamedExoticComponent<CombineProps$34>;

declare const Icon$8_: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8Z: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3h = typeof Icon$8_ & {
    Avatar: typeof Avatar$3g;
    Combine: typeof Combine$35;
    Text: typeof Icon$8Z;
    colorPrimary: string;
    title: string;
};
declare const Icons$3g: CompoundedIcon$3h;

type AvatarProps$3f = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3f: React__default.NamedExoticComponent<AvatarProps$3f>;

declare const Icon$8Y: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$33 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$34: React__default.NamedExoticComponent<CombineProps$33>;

declare const Icon$8X: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8W: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3g = typeof Icon$8X & {
    Avatar: typeof Avatar$3f;
    Color: typeof Icon$8Y;
    Combine: typeof Combine$34;
    Text: typeof Icon$8W;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$3f: CompoundedIcon$3g;

type AvatarProps$3e = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3e: React__default.NamedExoticComponent<AvatarProps$3e>;

declare const Icon$8V: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$32 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$33: React__default.NamedExoticComponent<CombineProps$32>;

declare const Icon$8U: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8T: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3f = typeof Icon$8U & {
    Avatar: typeof Avatar$3e;
    Color: typeof Icon$8V;
    Combine: typeof Combine$33;
    Text: typeof Icon$8T;
    colorPrimary: string;
    title: string;
};
declare const Icons$3e: CompoundedIcon$3f;

type AvatarProps$3d = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3d: React__default.NamedExoticComponent<AvatarProps$3d>;

declare const Icon$8S: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8R: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8Q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8P: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8O: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8N: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3e = typeof Icon$8P & {
    Avatar: typeof Avatar$3d;
    Brand: typeof Icon$8R;
    BrandColor: typeof Icon$8S;
    Color: typeof Icon$8Q;
    Text: typeof Icon$8O;
    TextCn: typeof Icon$8N;
    colorPrimary: string;
    title: string;
};
declare const Icons$3d: CompoundedIcon$3e;

type AvatarProps$3c = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3c: React__default.NamedExoticComponent<AvatarProps$3c>;

declare const Icon$8M: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8L: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8K: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$31 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$32: React__default.NamedExoticComponent<CombineProps$31>;

declare const Icon$8J: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8I: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3d = typeof Icon$8J & {
    Avatar: typeof Avatar$3c;
    Brand: typeof Icon$8L;
    BrandColor: typeof Icon$8M;
    Color: typeof Icon$8K;
    Combine: typeof Combine$32;
    Text: typeof Icon$8I;
    colorPrimary: string;
    title: string;
};
declare const Icons$3c: CompoundedIcon$3d;

type AvatarProps$3b = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3b: React__default.NamedExoticComponent<AvatarProps$3b>;

declare const Icon$8H: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8G: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8F: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$30 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$31: React__default.NamedExoticComponent<CombineProps$30>;

declare const Icon$8E: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8D: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3c = typeof Icon$8E & {
    Avatar: typeof Avatar$3b;
    Brand: typeof Icon$8G;
    BrandColor: typeof Icon$8H;
    Color: typeof Icon$8F;
    Combine: typeof Combine$31;
    Text: typeof Icon$8D;
    colorPrimary: string;
    title: string;
};
declare const Icons$3b: CompoundedIcon$3c;

type AvatarProps$3a = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3a: React__default.NamedExoticComponent<AvatarProps$3a>;

declare const Icon$8C: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2$ extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$30: React__default.NamedExoticComponent<CombineProps$2$>;

declare const Icon$8B: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8A: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3b = typeof Icon$8B & {
    Avatar: typeof Avatar$3a;
    Color: typeof Icon$8C;
    Combine: typeof Combine$30;
    Text: typeof Icon$8A;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$3a: CompoundedIcon$3b;

type AvatarProps$39 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$39: React__default.NamedExoticComponent<AvatarProps$39>;

declare const Icon$8z: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2_ extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2$: React__default.NamedExoticComponent<CombineProps$2_>;

declare const Icon$8y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8x: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8w: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3a = typeof Icon$8y & {
    Avatar: typeof Avatar$39;
    Color: typeof Icon$8z;
    Combine: typeof Combine$2$;
    Text: typeof Icon$8x;
    TextColor: typeof Icon$8w;
    colorPrimary: string;
    title: string;
};
declare const Icons$39: CompoundedIcon$3a;

type AvatarProps$38 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$38: React__default.NamedExoticComponent<AvatarProps$38>;

declare const Icon$8v: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2Z extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2_: React__default.NamedExoticComponent<CombineProps$2Z>;

declare const Icon$8u: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8t: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$39 = typeof Icon$8u & {
    Avatar: typeof Avatar$38;
    Color: typeof Icon$8v;
    Combine: typeof Combine$2_;
    Text: typeof Icon$8t;
    colorPrimary: string;
    title: string;
};
declare const Icons$38: CompoundedIcon$39;

type AvatarProps$37 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$37: React__default.NamedExoticComponent<AvatarProps$37>;

type CombineProps$2Y = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2Z: React__default.NamedExoticComponent<CombineProps$2Y>;

declare const Icon$8s: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8r: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$38 = typeof Icon$8s & {
    Avatar: typeof Avatar$37;
    Combine: typeof Combine$2Z;
    Text: typeof Icon$8r;
    colorPrimary: string;
    title: string;
};
declare const Icons$37: CompoundedIcon$38;

type AvatarProps$36 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$36: React__default.NamedExoticComponent<AvatarProps$36>;

type CombineProps$2X = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2Y: React__default.NamedExoticComponent<CombineProps$2X>;

declare const Icon$8q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8p: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$37 = typeof Icon$8q & {
    Avatar: typeof Avatar$36;
    Combine: typeof Combine$2Y;
    Text: typeof Icon$8p;
    colorPrimary: string;
    title: string;
};
declare const Icons$36: CompoundedIcon$37;

type AvatarProps$35 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$35: React__default.NamedExoticComponent<AvatarProps$35>;

declare const Icon$8o: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2W extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2X: React__default.NamedExoticComponent<CombineProps$2W>;

declare const Icon$8n: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8m: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$36 = typeof Icon$8n & {
    Avatar: typeof Avatar$35;
    Color: typeof Icon$8o;
    Combine: typeof Combine$2X;
    Text: typeof Icon$8m;
    colorPrimary: string;
    title: string;
};
declare const Icons$35: CompoundedIcon$36;

type AvatarProps$34 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$34: React__default.NamedExoticComponent<AvatarProps$34>;

declare const Icon$8l: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2V extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2W: React__default.NamedExoticComponent<CombineProps$2V>;

declare const Icon$8k: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8j: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$35 = typeof Icon$8k & {
    Avatar: typeof Avatar$34;
    Color: typeof Icon$8l;
    Combine: typeof Combine$2W;
    Text: typeof Icon$8j;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$34: CompoundedIcon$35;

type AvatarProps$33 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$33: React__default.NamedExoticComponent<AvatarProps$33>;

declare const Icon$8i: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2U extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2V: React__default.NamedExoticComponent<CombineProps$2U>;

declare const Icon$8h: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8g: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$34 = typeof Icon$8h & {
    Avatar: typeof Avatar$33;
    Color: typeof Icon$8i;
    Combine: typeof Combine$2V;
    Text: typeof Icon$8g;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$33: CompoundedIcon$34;

type AvatarProps$32 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$32: React__default.NamedExoticComponent<AvatarProps$32>;

declare const Icon$8f: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2T extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2U: React__default.NamedExoticComponent<CombineProps$2T>;

declare const Icon$8e: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8d: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$33 = typeof Icon$8e & {
    Avatar: typeof Avatar$32;
    Color: typeof Icon$8f;
    Combine: typeof Combine$2U;
    Text: typeof Icon$8d;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$32: CompoundedIcon$33;

type AvatarProps$31 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$31: React__default.NamedExoticComponent<AvatarProps$31>;

declare const Icon$8c: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2S extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2T: React__default.NamedExoticComponent<CombineProps$2S>;

declare const Icon$8b: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$8a: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$32 = typeof Icon$8b & {
    Avatar: typeof Avatar$31;
    Color: typeof Icon$8c;
    Combine: typeof Combine$2T;
    Text: typeof Icon$8a;
    colorPrimary: string;
    title: string;
};
declare const Icons$31: CompoundedIcon$32;

type AvatarProps$30 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$30: React__default.NamedExoticComponent<AvatarProps$30>;

declare const Icon$89: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2R extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2S: React__default.NamedExoticComponent<CombineProps$2R>;

declare const Icon$88: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$87: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$31 = typeof Icon$88 & {
    Avatar: typeof Avatar$30;
    Color: typeof Icon$89;
    Combine: typeof Combine$2S;
    Text: typeof Icon$87;
    colorPrimary: string;
    title: string;
};
declare const Icons$30: CompoundedIcon$31;

type AvatarProps$2$ = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2$: React__default.NamedExoticComponent<AvatarProps$2$>;

declare const Icon$86: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2Q extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2R: React__default.NamedExoticComponent<CombineProps$2Q>;

declare const Icon$85: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$84: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$30 = typeof Icon$85 & {
    Avatar: typeof Avatar$2$;
    Color: typeof Icon$86;
    Combine: typeof Combine$2R;
    Text: typeof Icon$84;
    colorPrimary: string;
    title: string;
};
declare const Icons$2$: CompoundedIcon$30;

type AvatarProps$2_ = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2_: React__default.NamedExoticComponent<AvatarProps$2_>;

declare const Icon$83: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2P extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2Q: React__default.NamedExoticComponent<CombineProps$2P>;

declare const Icon$82: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$81: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2$ = typeof Icon$82 & {
    Avatar: typeof Avatar$2_;
    Color: typeof Icon$83;
    Combine: typeof Combine$2Q;
    Text: typeof Icon$81;
    colorPrimary: string;
    title: string;
};
declare const Icons$2_: CompoundedIcon$2$;

type AvatarProps$2Z = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2Z: React__default.NamedExoticComponent<AvatarProps$2Z>;

declare const Icon$80: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2O extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2P: React__default.NamedExoticComponent<CombineProps$2O>;

declare const Icon$7$: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7_: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2_ = typeof Icon$7$ & {
    Avatar: typeof Avatar$2Z;
    Color: typeof Icon$80;
    Combine: typeof Combine$2P;
    Text: typeof Icon$7_;
    colorPrimary: string;
    title: string;
};
declare const Icons$2Z: CompoundedIcon$2_;

type AvatarProps$2Y = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2Y: React__default.NamedExoticComponent<AvatarProps$2Y>;

declare const Icon$7Z: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2N extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2O: React__default.NamedExoticComponent<CombineProps$2N>;

declare const Icon$7Y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7X: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2Z = typeof Icon$7Y & {
    Avatar: typeof Avatar$2Y;
    Color: typeof Icon$7Z;
    Combine: typeof Combine$2O;
    Text: typeof Icon$7X;
    colorPrimary: string;
    title: string;
};
declare const Icons$2Y: CompoundedIcon$2Z;

type AvatarProps$2X = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2X: React__default.NamedExoticComponent<AvatarProps$2X>;

declare const Icon$7W: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2M extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2N: React__default.NamedExoticComponent<CombineProps$2M>;

declare const Icon$7V: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7U: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2Y = typeof Icon$7V & {
    Avatar: typeof Avatar$2X;
    Color: typeof Icon$7W;
    Combine: typeof Combine$2N;
    Text: typeof Icon$7U;
    colorPrimary: string;
    title: string;
};
declare const Icons$2X: CompoundedIcon$2Y;

type AvatarProps$2W = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2W: React__default.NamedExoticComponent<AvatarProps$2W>;

type CombineProps$2L = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2M: React__default.NamedExoticComponent<CombineProps$2L>;

declare const Icon$7T: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7S: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2X = typeof Icon$7T & {
    Avatar: typeof Avatar$2W;
    Combine: typeof Combine$2M;
    Text: typeof Icon$7S;
    colorPrimary: string;
    title: string;
};
declare const Icons$2W: CompoundedIcon$2X;

type AvatarProps$2V = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2V: React__default.NamedExoticComponent<AvatarProps$2V>;

declare const Icon$7R: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7Q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7P: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2K extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2L: React__default.NamedExoticComponent<CombineProps$2K>;

declare const Icon$7O: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7N: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2W = typeof Icon$7O & {
    Avatar: typeof Avatar$2V;
    Brand: typeof Icon$7R;
    BrandColor: typeof Icon$7Q;
    Color: typeof Icon$7P;
    Combine: typeof Combine$2L;
    Text: typeof Icon$7N;
    colorPrimary: string;
    title: string;
};
declare const Icons$2V: CompoundedIcon$2W;

type AvatarProps$2U = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2U: React__default.NamedExoticComponent<AvatarProps$2U>;

declare const Icon$7M: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2J extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2K: React__default.NamedExoticComponent<CombineProps$2J>;

declare const Icon$7L: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7K: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2V = typeof Icon$7L & {
    Avatar: typeof Avatar$2U;
    Color: typeof Icon$7M;
    Combine: typeof Combine$2K;
    Text: typeof Icon$7K;
    colorPrimary: string;
    title: string;
};
declare const Icons$2U: CompoundedIcon$2V;

type AvatarProps$2T = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2T: React__default.NamedExoticComponent<AvatarProps$2T>;

type CombineProps$2I = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2J: React__default.NamedExoticComponent<CombineProps$2I>;

declare const Icon$7J: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7I: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2U = typeof Icon$7J & {
    Avatar: typeof Avatar$2T;
    Combine: typeof Combine$2J;
    Text: typeof Icon$7I;
    colorPrimary: string;
    title: string;
};
declare const Icons$2T: CompoundedIcon$2U;

type AvatarProps$2S = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2S: React__default.NamedExoticComponent<AvatarProps$2S>;

declare const Icon$7H: React__default.NamedExoticComponent<RNIconProps$1>;

type CombineProps$2H = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2I: React__default.NamedExoticComponent<CombineProps$2H>;

declare const Icon$7G: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7F: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2T = typeof Icon$7G & {
    Avatar: typeof Avatar$2S;
    Color: typeof Icon$7H;
    Combine: typeof Combine$2I;
    Text: typeof Icon$7F;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$2S: CompoundedIcon$2T;

type AvatarProps$2R = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2R: React__default.NamedExoticComponent<AvatarProps$2R>;

declare const Icon$7E: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7D: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7C: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2G extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2H: React__default.NamedExoticComponent<CombineProps$2G>;

declare const Icon$7B: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7A: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2S = typeof Icon$7B & {
    Avatar: typeof Avatar$2R;
    Brand: typeof Icon$7D;
    BrandColor: typeof Icon$7E;
    Color: typeof Icon$7C;
    Combine: typeof Combine$2H;
    Text: typeof Icon$7A;
    colorPrimary: string;
    title: string;
};
declare const Icons$2R: CompoundedIcon$2S;

type AvatarProps$2Q = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2Q: React__default.NamedExoticComponent<AvatarProps$2Q>;

type CombineProps$2F = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2G: React__default.NamedExoticComponent<CombineProps$2F>;

declare const Icon$7z: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7y: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2R = typeof Icon$7z & {
    Avatar: typeof Avatar$2Q;
    Combine: typeof Combine$2G;
    Text: typeof Icon$7y;
    colorPrimary: string;
    title: string;
};
declare const Icons$2Q: CompoundedIcon$2R;

type AvatarProps$2P = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2P: React__default.NamedExoticComponent<AvatarProps$2P>;

declare const Icon$7x: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2E extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2F: React__default.NamedExoticComponent<CombineProps$2E>;

declare const Icon$7w: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7v: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2Q = typeof Icon$7w & {
    Avatar: typeof Avatar$2P;
    Color: typeof Icon$7x;
    Combine: typeof Combine$2F;
    Text: typeof Icon$7v;
    colorPrimary: string;
    title: string;
};
declare const Icons$2P: CompoundedIcon$2Q;

type AvatarProps$2O = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2O: React__default.NamedExoticComponent<AvatarProps$2O>;

declare const Icon$7u: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2D extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2E: React__default.NamedExoticComponent<CombineProps$2D>;

declare const Icon$7t: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7s: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2P = typeof Icon$7t & {
    Avatar: typeof Avatar$2O;
    Color: typeof Icon$7u;
    Combine: typeof Combine$2E;
    Text: typeof Icon$7s;
    colorPrimary: string;
    title: string;
};
declare const Icons$2O: CompoundedIcon$2P;

type AvatarProps$2N = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2N: React__default.NamedExoticComponent<AvatarProps$2N>;

declare const Icon$7r: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2C extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2D: React__default.NamedExoticComponent<CombineProps$2C>;

declare const Icon$7q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7p: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2O = typeof Icon$7q & {
    Avatar: typeof Avatar$2N;
    Color: typeof Icon$7r;
    Combine: typeof Combine$2D;
    Text: typeof Icon$7p;
    colorPrimary: string;
    title: string;
};
declare const Icons$2N: CompoundedIcon$2O;

type AvatarProps$2M = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2M: React__default.NamedExoticComponent<AvatarProps$2M>;

declare const Icon$7o: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2B extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2C: React__default.NamedExoticComponent<CombineProps$2B>;

declare const Icon$7n: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7m: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2N = typeof Icon$7n & {
    Avatar: typeof Avatar$2M;
    Color: typeof Icon$7o;
    Combine: typeof Combine$2C;
    Text: typeof Icon$7m;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$2M: CompoundedIcon$2N;

type AvatarProps$2L = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2L: React__default.NamedExoticComponent<AvatarProps$2L>;

declare const Icon$7l: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2A extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2B: React__default.NamedExoticComponent<CombineProps$2A>;

declare const Icon$7k: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7j: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2M = typeof Icon$7k & {
    Avatar: typeof Avatar$2L;
    Color: typeof Icon$7l;
    Combine: typeof Combine$2B;
    Text: typeof Icon$7j;
    colorPrimary: string;
    title: string;
};
declare const Icons$2L: CompoundedIcon$2M;

type AvatarProps$2K = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2K: React__default.NamedExoticComponent<AvatarProps$2K>;

declare const Icon$7i: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2z extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2A: React__default.NamedExoticComponent<CombineProps$2z>;

declare const Icon$7h: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7g: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2L = typeof Icon$7h & {
    Avatar: typeof Avatar$2K;
    Color: typeof Icon$7i;
    Combine: typeof Combine$2A;
    Text: typeof Icon$7g;
    colorPrimary: string;
    title: string;
};
declare const Icons$2K: CompoundedIcon$2L;

type AvatarProps$2J = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2J: React__default.NamedExoticComponent<AvatarProps$2J>;

type CombineProps$2y = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2z: React__default.NamedExoticComponent<CombineProps$2y>;

declare const Icon$7f: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7e: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2K = typeof Icon$7f & {
    Avatar: typeof Avatar$2J;
    Combine: typeof Combine$2z;
    Text: typeof Icon$7e;
    colorPrimary: string;
    title: string;
};
declare const Icons$2J: CompoundedIcon$2K;

type AvatarProps$2I = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2I: React__default.NamedExoticComponent<AvatarProps$2I>;

declare const Icon$7d: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2x extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2y: React__default.NamedExoticComponent<CombineProps$2x>;

declare const Icon$7c: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7b: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2J = typeof Icon$7c & {
    Avatar: typeof Avatar$2I;
    Color: typeof Icon$7d;
    Combine: typeof Combine$2y;
    Text: typeof Icon$7b;
    colorPrimary: string;
    title: string;
};
declare const Icons$2I: CompoundedIcon$2J;

type AvatarProps$2H = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2H: React__default.NamedExoticComponent<AvatarProps$2H>;

type CombineProps$2w = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2x: React__default.NamedExoticComponent<CombineProps$2w>;

declare const Icon$7a: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$79: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2I = typeof Icon$7a & {
    Avatar: typeof Avatar$2H;
    Combine: typeof Combine$2x;
    Text: typeof Icon$79;
    colorPrimary: string;
    title: string;
};
declare const Icons$2H: CompoundedIcon$2I;

type AvatarProps$2G = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2G: React__default.NamedExoticComponent<AvatarProps$2G>;

type CombineProps$2v = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2w: React__default.NamedExoticComponent<CombineProps$2v>;

declare const Icon$78: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$77: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2H = typeof Icon$78 & {
    Avatar: typeof Avatar$2G;
    Combine: typeof Combine$2w;
    Text: typeof Icon$77;
    colorPrimary: string;
    title: string;
};
declare const Icons$2G: CompoundedIcon$2H;

type AvatarProps$2F = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2F: React__default.NamedExoticComponent<AvatarProps$2F>;

type CombineProps$2u = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2v: React__default.NamedExoticComponent<CombineProps$2u>;

declare const Icon$76: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$75: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2G = typeof Icon$76 & {
    Avatar: typeof Avatar$2F;
    Combine: typeof Combine$2v;
    Text: typeof Icon$75;
    colorPrimary: string;
    title: string;
};
declare const Icons$2F: CompoundedIcon$2G;

type AvatarProps$2E = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2E: React__default.NamedExoticComponent<AvatarProps$2E>;

declare const Icon$74: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2t extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2u: React__default.NamedExoticComponent<CombineProps$2t>;

declare const Icon$73: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$72: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2F = typeof Icon$73 & {
    Avatar: typeof Avatar$2E;
    Color: typeof Icon$74;
    Combine: typeof Combine$2u;
    Text: typeof Icon$72;
    colorPrimary: string;
    title: string;
};
declare const Icons$2E: CompoundedIcon$2F;

type AvatarProps$2D = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2D: React__default.NamedExoticComponent<AvatarProps$2D>;

declare const Icon$71: React__default.NamedExoticComponent<RNIconProps$1>;

type CombineProps$2s = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2t: React__default.NamedExoticComponent<CombineProps$2s>;

declare const Icon$70: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6$: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2E = typeof Icon$70 & {
    Avatar: typeof Avatar$2D;
    Color: typeof Icon$71;
    Combine: typeof Combine$2t;
    Text: typeof Icon$6$;
    colorPrimary: string;
    title: string;
};
declare const Icons$2D: CompoundedIcon$2E;

type AvatarProps$2C = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2C: React__default.NamedExoticComponent<AvatarProps$2C>;

declare const Icon$6_: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2r extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2s: React__default.NamedExoticComponent<CombineProps$2r>;

declare const Icon$6Z: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6Y: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2D = typeof Icon$6Z & {
    Avatar: typeof Avatar$2C;
    Color: typeof Icon$6_;
    Combine: typeof Combine$2s;
    Text: typeof Icon$6Y;
    colorPrimary: string;
    title: string;
};
declare const Icons$2C: CompoundedIcon$2D;

type AvatarProps$2B = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2B: React__default.NamedExoticComponent<AvatarProps$2B>;

declare const Icon$6X: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2q extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2r: React__default.NamedExoticComponent<CombineProps$2q>;

declare const Icon$6W: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6V: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2C = typeof Icon$6W & {
    Avatar: typeof Avatar$2B;
    Color: typeof Icon$6X;
    Combine: typeof Combine$2r;
    Text: typeof Icon$6V;
    colorPrimary: string;
    title: string;
};
declare const Icons$2B: CompoundedIcon$2C;

type AvatarProps$2A = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2A: React__default.NamedExoticComponent<AvatarProps$2A>;

declare const Icon$6U: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2p extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2q: React__default.NamedExoticComponent<CombineProps$2p>;

declare const Icon$6T: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6S: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2B = typeof Icon$6T & {
    Avatar: typeof Avatar$2A;
    Color: typeof Icon$6U;
    Combine: typeof Combine$2q;
    Text: typeof Icon$6S;
    colorPrimary: string;
    title: string;
};
declare const Icons$2A: CompoundedIcon$2B;

type AvatarProps$2z = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2z: React__default.NamedExoticComponent<AvatarProps$2z>;

declare const Icon$6R: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2o extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2p: React__default.NamedExoticComponent<CombineProps$2o>;

declare const Icon$6Q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6P: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2A = typeof Icon$6Q & {
    Avatar: typeof Avatar$2z;
    Color: typeof Icon$6R;
    Combine: typeof Combine$2p;
    Text: typeof Icon$6P;
    colorPrimary: string;
    title: string;
};
declare const Icons$2z: CompoundedIcon$2A;

type AvatarProps$2y = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2y: React__default.NamedExoticComponent<AvatarProps$2y>;

type CombineProps$2n = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2o: React__default.NamedExoticComponent<CombineProps$2n>;

declare const Icon$6O: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6N: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2z = typeof Icon$6O & {
    Avatar: typeof Avatar$2y;
    Combine: typeof Combine$2o;
    Text: typeof Icon$6N;
    colorPrimary: string;
    title: string;
};
declare const Icons$2y: CompoundedIcon$2z;

type AvatarProps$2x = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2x: React__default.NamedExoticComponent<AvatarProps$2x>;

type CombineProps$2m = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2n: React__default.NamedExoticComponent<CombineProps$2m>;

declare const Icon$6M: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6L: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2y = typeof Icon$6M & {
    Avatar: typeof Avatar$2x;
    Combine: typeof Combine$2n;
    Text: typeof Icon$6L;
    colorPrimary: string;
    title: string;
};
declare const Icons$2x: CompoundedIcon$2y;

type AvatarProps$2w = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2w: React__default.NamedExoticComponent<AvatarProps$2w>;

type CombineProps$2l = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2m: React__default.NamedExoticComponent<CombineProps$2l>;

declare const Icon$6K: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6J: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2x = typeof Icon$6K & {
    Avatar: typeof Avatar$2w;
    Combine: typeof Combine$2m;
    Text: typeof Icon$6J;
    colorPrimary: string;
    title: string;
};
declare const Icons$2w: CompoundedIcon$2x;

type AvatarProps$2v = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2v: React__default.NamedExoticComponent<AvatarProps$2v>;

type CombineProps$2k = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2l: React__default.NamedExoticComponent<CombineProps$2k>;

declare const Icon$6I: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6H: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2w = typeof Icon$6I & {
    Avatar: typeof Avatar$2v;
    Combine: typeof Combine$2l;
    Text: typeof Icon$6H;
    colorPrimary: string;
    title: string;
};
declare const Icons$2v: CompoundedIcon$2w;

type AvatarProps$2u = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2u: React__default.NamedExoticComponent<AvatarProps$2u>;

type CombineProps$2j = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2k: React__default.NamedExoticComponent<CombineProps$2j>;

declare const Icon$6G: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6F: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2v = typeof Icon$6G & {
    Avatar: typeof Avatar$2u;
    Combine: typeof Combine$2k;
    Text: typeof Icon$6F;
    colorPrimary: string;
    title: string;
};
declare const Icons$2u: CompoundedIcon$2v;

type AvatarProps$2t = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2t: React__default.NamedExoticComponent<AvatarProps$2t>;

declare const Icon$6E: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2i extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2j: React__default.NamedExoticComponent<CombineProps$2i>;

declare const Icon$6D: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6C: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2u = typeof Icon$6D & {
    Avatar: typeof Avatar$2t;
    Color: typeof Icon$6E;
    Combine: typeof Combine$2j;
    Text: typeof Icon$6C;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$2t: CompoundedIcon$2u;

type AvatarProps$2s = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2s: React__default.NamedExoticComponent<AvatarProps$2s>;

declare const Icon$6B: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2h extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2i: React__default.NamedExoticComponent<CombineProps$2h>;

declare const Icon$6A: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6z: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2t = typeof Icon$6A & {
    Avatar: typeof Avatar$2s;
    Color: typeof Icon$6B;
    Combine: typeof Combine$2i;
    Simple: typeof Icon$6B;
    Text: typeof Icon$6z;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$2s: CompoundedIcon$2t;

type AvatarProps$2r = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2r: React__default.NamedExoticComponent<AvatarProps$2r>;

type CombineProps$2g = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2h: React__default.NamedExoticComponent<CombineProps$2g>;

declare const Icon$6y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6x: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2s = typeof Icon$6y & {
    Avatar: typeof Avatar$2r;
    Combine: typeof Combine$2h;
    Text: typeof Icon$6x;
    colorPrimary: string;
    title: string;
};
declare const Icons$2r: CompoundedIcon$2s;

type AvatarProps$2q = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2q: React__default.NamedExoticComponent<AvatarProps$2q>;

type CombineProps$2f = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2g: React__default.NamedExoticComponent<CombineProps$2f>;

declare const Icon$6w: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6v: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2r = typeof Icon$6w & {
    Avatar: typeof Avatar$2q;
    Combine: typeof Combine$2g;
    Text: typeof Icon$6v;
    colorPrimary: string;
    title: string;
};
declare const Icons$2q: CompoundedIcon$2r;

type AvatarProps$2p = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2p: React__default.NamedExoticComponent<AvatarProps$2p>;

type CombineProps$2e = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2f: React__default.NamedExoticComponent<CombineProps$2e>;

declare const Icon$6u: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6t: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2q = typeof Icon$6u & {
    Avatar: typeof Avatar$2p;
    Combine: typeof Combine$2f;
    Text: typeof Icon$6t;
    colorPrimary: string;
    title: string;
};
declare const Icons$2p: CompoundedIcon$2q;

type AvatarProps$2o = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2o: React__default.NamedExoticComponent<AvatarProps$2o>;

type CombineProps$2d = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2e: React__default.NamedExoticComponent<CombineProps$2d>;

declare const Icon$6s: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6r: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2p = typeof Icon$6s & {
    Avatar: typeof Avatar$2o;
    Combine: typeof Combine$2e;
    Text: typeof Icon$6r;
    colorPrimary: string;
    title: string;
};
declare const Icons$2o: CompoundedIcon$2p;

type AvatarProps$2n = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2n: React__default.NamedExoticComponent<AvatarProps$2n>;

declare const Icon$6q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6p: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2o = typeof Icon$6q & {
    Avatar: typeof Avatar$2n;
    Text: typeof Icon$6p;
    colorPrimary: string;
    title: string;
};
declare const Icons$2n: CompoundedIcon$2o;

type AvatarProps$2m = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2m: React__default.NamedExoticComponent<AvatarProps$2m>;

declare const Icon$6o: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2c extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2d: React__default.NamedExoticComponent<CombineProps$2c>;

declare const Icon$6n: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6m: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2n = typeof Icon$6n & {
    Avatar: typeof Avatar$2m;
    Color: typeof Icon$6o;
    Combine: typeof Combine$2d;
    Text: typeof Icon$6m;
    colorPrimary: string;
    title: string;
};
declare const Icons$2m: CompoundedIcon$2n;

type AvatarProps$2l = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2l: React__default.NamedExoticComponent<AvatarProps$2l>;

declare const Icon$6l: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6k: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6j: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6i: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2m = typeof Icon$6i & {
    Avatar: typeof Avatar$2l;
    Brand: typeof Icon$6k;
    BrandColor: typeof Icon$6l;
    Color: typeof Icon$6j;
    colorPrimary: string;
    title: string;
};
declare const Icons$2l: CompoundedIcon$2m;

type AvatarProps$2k = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2k: React__default.NamedExoticComponent<AvatarProps$2k>;

type CombineProps$2b = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$2c: React__default.NamedExoticComponent<CombineProps$2b>;

declare const Icon$6h: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6g: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2l = typeof Icon$6h & {
    Avatar: typeof Avatar$2k;
    Combine: typeof Combine$2c;
    Text: typeof Icon$6g;
    colorPrimary: string;
    title: string;
};
declare const Icons$2k: CompoundedIcon$2l;

type AvatarProps$2j = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2j: React__default.NamedExoticComponent<AvatarProps$2j>;

declare const Icon$6f: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2a extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2b: React__default.NamedExoticComponent<CombineProps$2a>;

declare const Icon$6e: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6d: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2k = typeof Icon$6e & {
    Avatar: typeof Avatar$2j;
    Color: typeof Icon$6f;
    Combine: typeof Combine$2b;
    Text: typeof Icon$6d;
    colorPrimary: string;
    title: string;
};
declare const Icons$2j: CompoundedIcon$2k;

type AvatarProps$2i = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2i: React__default.NamedExoticComponent<AvatarProps$2i>;

declare const Icon$6c: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$29 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2a: React__default.NamedExoticComponent<CombineProps$29>;

declare const Icon$6b: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$6a: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2j = typeof Icon$6b & {
    Avatar: typeof Avatar$2i;
    Color: typeof Icon$6c;
    Combine: typeof Combine$2a;
    Text: typeof Icon$6a;
    colorPrimary: string;
    title: string;
};
declare const Icons$2i: CompoundedIcon$2j;

type AvatarProps$2h = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2h: React__default.NamedExoticComponent<AvatarProps$2h>;

type CombineProps$28 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$29: React__default.NamedExoticComponent<CombineProps$28>;

declare const Icon$69: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$68: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2i = typeof Icon$69 & {
    Avatar: typeof Avatar$2h;
    Combine: typeof Combine$29;
    Text: typeof Icon$68;
    colorPrimary: string;
    title: string;
};
declare const Icons$2h: CompoundedIcon$2i;

type AvatarProps$2g = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2g: React__default.NamedExoticComponent<AvatarProps$2g>;

declare const Combine$28: React__default.NamedExoticComponent<RNIconCombineProps$1>;

declare const Icon$67: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$66: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2h = typeof Icon$67 & {
    Avatar: typeof Avatar$2g;
    Combine: typeof Combine$28;
    Text: typeof Icon$66;
    colorPrimary: string;
    title: string;
};
declare const Icons$2g: CompoundedIcon$2h;

type AvatarProps$2f = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2f: React__default.NamedExoticComponent<AvatarProps$2f>;

declare const Icon$65: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$27 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$27: React__default.NamedExoticComponent<CombineProps$27>;

declare const Icon$64: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$63: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2g = typeof Icon$64 & {
    Avatar: typeof Avatar$2f;
    Color: typeof Icon$65;
    Combine: typeof Combine$27;
    Text: typeof Icon$63;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$2f: CompoundedIcon$2g;

type AvatarProps$2e = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2e: React__default.NamedExoticComponent<AvatarProps$2e>;

type CombineProps$26 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$26: React__default.NamedExoticComponent<CombineProps$26>;

declare const Icon$62: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$61: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2f = typeof Icon$62 & {
    Avatar: typeof Avatar$2e;
    Combine: typeof Combine$26;
    Text: typeof Icon$61;
    colorPrimary: string;
    title: string;
};
declare const Icons$2e: CompoundedIcon$2f;

type AvatarProps$2d = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2d: React__default.NamedExoticComponent<AvatarProps$2d>;

type CombineProps$25 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$25: React__default.NamedExoticComponent<CombineProps$25>;

declare const Icon$60: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5$: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2e = typeof Icon$60 & {
    Avatar: typeof Avatar$2d;
    Combine: typeof Combine$25;
    Text: typeof Icon$5$;
    colorPrimary: string;
    title: string;
};
declare const Icons$2d: CompoundedIcon$2e;

type AvatarProps$2c = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2c: React__default.NamedExoticComponent<AvatarProps$2c>;

declare const Icon$5_: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$24 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$24: React__default.NamedExoticComponent<CombineProps$24>;

declare const Icon$5Z: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5Y: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2d = typeof Icon$5Z & {
    Avatar: typeof Avatar$2c;
    Color: typeof Icon$5_;
    Combine: typeof Combine$24;
    Text: typeof Icon$5Y;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$2c: CompoundedIcon$2d;

type AvatarProps$2b = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2b: React__default.NamedExoticComponent<AvatarProps$2b>;

declare const Icon$5X: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$23 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$23: React__default.NamedExoticComponent<CombineProps$23>;

declare const Icon$5W: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5V: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2c = typeof Icon$5W & {
    Avatar: typeof Avatar$2b;
    Color: typeof Icon$5X;
    Combine: typeof Combine$23;
    Text: typeof Icon$5V;
    colorPrimary: string;
    title: string;
};
declare const Icons$2b: CompoundedIcon$2c;

type AvatarProps$2a = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2a: React__default.NamedExoticComponent<AvatarProps$2a>;

declare const Icon$5U: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$22 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$22: React__default.NamedExoticComponent<CombineProps$22>;

declare const Icon$5T: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5S: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2b = typeof Icon$5T & {
    Avatar: typeof Avatar$2a;
    Color: typeof Icon$5U;
    Combine: typeof Combine$22;
    Text: typeof Icon$5S;
    colorPrimary: string;
    title: string;
};
declare const Icons$2a: CompoundedIcon$2b;

type AvatarProps$29 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$29: React__default.NamedExoticComponent<AvatarProps$29>;

declare const Icon$5R: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$21 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$21: React__default.NamedExoticComponent<CombineProps$21>;

declare const Icon$5Q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5P: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2a = typeof Icon$5Q & {
    Avatar: typeof Avatar$29;
    Color: typeof Icon$5R;
    Combine: typeof Combine$21;
    Text: typeof Icon$5P;
    colorPrimary: string;
    title: string;
};
declare const Icons$29: CompoundedIcon$2a;

type AvatarProps$28 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$28: React__default.NamedExoticComponent<AvatarProps$28>;

type CombineProps$20 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$20: React__default.NamedExoticComponent<CombineProps$20>;

declare const Icon$5O: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5N: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$29 = typeof Icon$5O & {
    Avatar: typeof Avatar$28;
    Combine: typeof Combine$20;
    Text: typeof Icon$5N;
    colorPrimary: string;
    title: string;
};
declare const Icons$28: CompoundedIcon$29;

type AvatarProps$27 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$27: React__default.NamedExoticComponent<AvatarProps$27>;

type CombineProps$1$ = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1$: React__default.NamedExoticComponent<CombineProps$1$>;

declare const Icon$5M: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5L: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$28 = typeof Icon$5M & {
    Avatar: typeof Avatar$27;
    Combine: typeof Combine$1$;
    Text: typeof Icon$5L;
    colorPrimary: string;
    title: string;
};
declare const Icons$27: CompoundedIcon$28;

type AvatarProps$26 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$26: React__default.NamedExoticComponent<AvatarProps$26>;

declare const Icon$5K: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1_ extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1_: React__default.NamedExoticComponent<CombineProps$1_>;

declare const Icon$5J: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5I: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$27 = typeof Icon$5J & {
    Avatar: typeof Avatar$26;
    Color: typeof Icon$5K;
    Combine: typeof Combine$1_;
    Text: typeof Icon$5I;
    colorPrimary: string;
    title: string;
};
declare const Icons$26: CompoundedIcon$27;

type AvatarProps$25 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$25: React__default.NamedExoticComponent<AvatarProps$25>;

type CombineProps$1Z = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1Z: React__default.NamedExoticComponent<CombineProps$1Z>;

declare const Icon$5H: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5G: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$26 = typeof Icon$5H & {
    Avatar: typeof Avatar$25;
    Combine: typeof Combine$1Z;
    Text: typeof Icon$5G;
    colorPrimary: string;
    title: string;
};
declare const Icons$25: CompoundedIcon$26;

type AvatarProps$24 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$24: React__default.NamedExoticComponent<AvatarProps$24>;

declare const Icon$5F: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1Y extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1Y: React__default.NamedExoticComponent<CombineProps$1Y>;

declare const Icon$5E: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5D: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$25 = typeof Icon$5E & {
    Avatar: typeof Avatar$24;
    Color: typeof Icon$5F;
    Combine: typeof Combine$1Y;
    Text: typeof Icon$5D;
    colorPrimary: string;
    title: string;
};
declare const Icons$24: CompoundedIcon$25;

type AvatarProps$23 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$23: React__default.NamedExoticComponent<AvatarProps$23>;

declare const Icon$5C: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1X extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1X: React__default.NamedExoticComponent<CombineProps$1X>;

declare const Icon$5B: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5A: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5z: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$24 = typeof Icon$5B & {
    Avatar: typeof Avatar$23;
    Color: typeof Icon$5C;
    Combine: typeof Combine$1X;
    Text: typeof Icon$5A;
    TextCn: typeof Icon$5z;
    colorPrimary: string;
    title: string;
};
declare const Icons$23: CompoundedIcon$24;

type AvatarProps$22 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$22: React__default.NamedExoticComponent<AvatarProps$22>;

type CombineProps$1W = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1W: React__default.NamedExoticComponent<CombineProps$1W>;

declare const Icon$5y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5x: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$23 = typeof Icon$5y & {
    Avatar: typeof Avatar$22;
    Combine: typeof Combine$1W;
    Text: typeof Icon$5x;
    colorPrimary: string;
    title: string;
};
declare const Icons$22: CompoundedIcon$23;

type AvatarProps$21 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$21: React__default.NamedExoticComponent<AvatarProps$21>;

declare const Icon$5w: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1V extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1V: React__default.NamedExoticComponent<CombineProps$1V>;

declare const Icon$5v: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5u: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$22 = typeof Icon$5v & {
    Avatar: typeof Avatar$21;
    Color: typeof Icon$5w;
    Combine: typeof Combine$1V;
    Text: typeof Icon$5u;
    colorPrimary: string;
    title: string;
};
declare const Icons$21: CompoundedIcon$22;

type AvatarProps$20 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$20: React__default.NamedExoticComponent<AvatarProps$20>;

declare const Icon$5t: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1U extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1U: React__default.NamedExoticComponent<CombineProps$1U>;

declare const Icon$5s: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5r: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$21 = typeof Icon$5s & {
    Avatar: typeof Avatar$20;
    Color: typeof Icon$5t;
    Combine: typeof Combine$1U;
    Text: typeof Icon$5r;
    colorPrimary: string;
    title: string;
};
declare const Icons$20: CompoundedIcon$21;

type AvatarProps$1$ = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1$: React__default.NamedExoticComponent<AvatarProps$1$>;

declare const Icon$5q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Text: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$20 = typeof Icon$5q & {
    Avatar: typeof Avatar$1$;
    Text: typeof Text;
    colorPrimary: string;
    title: string;
};
declare const Icons$1$: CompoundedIcon$20;

type AvatarProps$1_ = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1_: React__default.NamedExoticComponent<AvatarProps$1_>;

type CombineProps$1T = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1T: React__default.NamedExoticComponent<CombineProps$1T>;

declare const Icon$5p: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5o: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1$ = typeof Icon$5p & {
    Avatar: typeof Avatar$1_;
    Combine: typeof Combine$1T;
    Text: typeof Icon$5o;
    colorPrimary: string;
    title: string;
};
declare const Icons$1_: CompoundedIcon$1$;

type AvatarProps$1Z = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1Z: React__default.NamedExoticComponent<AvatarProps$1Z>;

declare const Icon$5n: React__default.NamedExoticComponent<RNIconProps$1>;

type CombineProps$1S = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1S: React__default.NamedExoticComponent<CombineProps$1S>;

declare const Icon$5m: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5l: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1_ = typeof Icon$5m & {
    Avatar: typeof Avatar$1Z;
    Color: typeof Icon$5n;
    Combine: typeof Combine$1S;
    Text: typeof Icon$5l;
    colorPrimary: string;
    title: string;
};
declare const Icons$1Z: CompoundedIcon$1_;

type AvatarProps$1Y = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1Y: React__default.NamedExoticComponent<AvatarProps$1Y>;

declare const Icon$5k: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1R extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1R: React__default.NamedExoticComponent<CombineProps$1R>;

declare const Icon$5j: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5i: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1Z = typeof Icon$5j & {
    Avatar: typeof Avatar$1Y;
    Color: typeof Icon$5k;
    Combine: typeof Combine$1R;
    Text: typeof Icon$5i;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1Y: CompoundedIcon$1Z;

type AvatarProps$1X = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1X: React__default.NamedExoticComponent<AvatarProps$1X>;

declare const Icon$5h: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1Q extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1Q: React__default.NamedExoticComponent<CombineProps$1Q>;

declare const Icon$5g: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5f: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1Y = typeof Icon$5g & {
    Avatar: typeof Avatar$1X;
    Color: typeof Icon$5h;
    Combine: typeof Combine$1Q;
    Text: typeof Icon$5f;
    colorPrimary: string;
    title: string;
};
declare const Icons$1X: CompoundedIcon$1Y;

type AvatarProps$1W = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1W: React__default.NamedExoticComponent<AvatarProps$1W>;

declare const Icon$5e: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1P extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1P: React__default.NamedExoticComponent<CombineProps$1P>;

declare const Icon$5d: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5c: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1X = typeof Icon$5d & {
    Avatar: typeof Avatar$1W;
    Color: typeof Icon$5e;
    Combine: typeof Combine$1P;
    Text: typeof Icon$5c;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1W: CompoundedIcon$1X;

type AvatarProps$1V = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1V: React__default.NamedExoticComponent<AvatarProps$1V>;

type CombineProps$1O = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1O: React__default.NamedExoticComponent<CombineProps$1O>;

declare const Icon$5b: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$5a: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1W = typeof Icon$5b & {
    Avatar: typeof Avatar$1V;
    Combine: typeof Combine$1O;
    Text: typeof Icon$5a;
    colorPrimary: string;
    title: string;
};
declare const Icons$1V: CompoundedIcon$1W;

type AvatarProps$1U = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1U: React__default.NamedExoticComponent<AvatarProps$1U>;

declare const Icon$59: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1N extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1N: React__default.NamedExoticComponent<CombineProps$1N>;

declare const Icon$58: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$57: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1V = typeof Icon$58 & {
    Avatar: typeof Avatar$1U;
    Color: typeof Icon$59;
    Combine: typeof Combine$1N;
    Text: typeof Icon$57;
    colorPrimary: string;
    title: string;
};
declare const Icons$1U: CompoundedIcon$1V;

type AvatarProps$1T = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1T: React__default.NamedExoticComponent<AvatarProps$1T>;

declare const Icon$56: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1M extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1M: React__default.NamedExoticComponent<CombineProps$1M>;

declare const Icon$55: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$54: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1U = typeof Icon$55 & {
    Avatar: typeof Avatar$1T;
    Color: typeof Icon$56;
    Combine: typeof Combine$1M;
    Text: typeof Icon$54;
    colorPrimary: string;
    title: string;
};
declare const Icons$1T: CompoundedIcon$1U;

type AvatarProps$1S = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1S: React__default.NamedExoticComponent<AvatarProps$1S>;

declare const Icon$53: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1L extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1L: React__default.NamedExoticComponent<CombineProps$1L>;

declare const Icon$52: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$51: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1T = typeof Icon$52 & {
    Avatar: typeof Avatar$1S;
    Color: typeof Icon$53;
    Combine: typeof Combine$1L;
    Text: typeof Icon$51;
    colorPrimary: string;
    title: string;
};
declare const Icons$1S: CompoundedIcon$1T;

type AvatarProps$1R = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1R: React__default.NamedExoticComponent<AvatarProps$1R>;

declare const Icon$50: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1K extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1K: React__default.NamedExoticComponent<CombineProps$1K>;

declare const Icon$4$: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4_: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1S = typeof Icon$4$ & {
    Avatar: typeof Avatar$1R;
    Color: typeof Icon$50;
    Combine: typeof Combine$1K;
    Text: typeof Icon$4_;
    colorPrimary: string;
    title: string;
};
declare const Icons$1R: CompoundedIcon$1S;

type AvatarProps$1Q = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1Q: React__default.NamedExoticComponent<AvatarProps$1Q>;

declare const Icon$4Z: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1J extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1J: React__default.NamedExoticComponent<CombineProps$1J>;

declare const Icon$4Y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4X: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1R = typeof Icon$4Y & {
    Avatar: typeof Avatar$1Q;
    Color: typeof Icon$4Z;
    Combine: typeof Combine$1J;
    Text: typeof Icon$4X;
    colorPrimary: string;
    title: string;
};
declare const Icons$1Q: CompoundedIcon$1R;

type AvatarProps$1P = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1P: React__default.NamedExoticComponent<AvatarProps$1P>;

declare const Icon$4W: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1I extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1I: React__default.NamedExoticComponent<CombineProps$1I>;

declare const Icon$4V: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4U: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1Q = typeof Icon$4V & {
    Avatar: typeof Avatar$1P;
    Color: typeof Icon$4W;
    Combine: typeof Combine$1I;
    Text: typeof Icon$4U;
    colorPrimary: string;
    title: string;
};
declare const Icons$1P: CompoundedIcon$1Q;

type AvatarProps$1O = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1O: React__default.NamedExoticComponent<AvatarProps$1O>;

type CombineProps$1H = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1H: React__default.NamedExoticComponent<CombineProps$1H>;

declare const Icon$4T: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4S: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1P = typeof Icon$4T & {
    Avatar: typeof Avatar$1O;
    Combine: typeof Combine$1H;
    Text: typeof Icon$4S;
    colorPrimary: string;
    title: string;
};
declare const Icons$1O: CompoundedIcon$1P;

type AvatarProps$1N = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1N: React__default.NamedExoticComponent<AvatarProps$1N>;

type CombineProps$1G = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1G: React__default.NamedExoticComponent<CombineProps$1G>;

declare const Icon$4R: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4Q: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1O = typeof Icon$4R & {
    Avatar: typeof Avatar$1N;
    Combine: typeof Combine$1G;
    Text: typeof Icon$4Q;
    colorPrimary: string;
    title: string;
};
declare const Icons$1N: CompoundedIcon$1O;

type AvatarProps$1M = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1M: React__default.NamedExoticComponent<AvatarProps$1M>;

declare const Icon$4P: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1F extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1F: React__default.NamedExoticComponent<CombineProps$1F>;

declare const Icon$4O: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4N: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1N = typeof Icon$4O & {
    Avatar: typeof Avatar$1M;
    Color: typeof Icon$4P;
    Combine: typeof Combine$1F;
    Text: typeof Icon$4N;
    colorPrimary: string;
    title: string;
};
declare const Icons$1M: CompoundedIcon$1N;

type AvatarProps$1L = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1L: React__default.NamedExoticComponent<AvatarProps$1L>;

declare const Icon$4M: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1E extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1E: React__default.NamedExoticComponent<CombineProps$1E>;

declare const Icon$4L: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4K: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1M = typeof Icon$4L & {
    Avatar: typeof Avatar$1L;
    Color: typeof Icon$4M;
    Combine: typeof Combine$1E;
    Text: typeof Icon$4K;
    colorPrimary: string;
    title: string;
};
declare const Icons$1L: CompoundedIcon$1M;

type AvatarProps$1K = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1K: React__default.NamedExoticComponent<AvatarProps$1K>;

declare const Icon$4J: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1D extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1D: React__default.NamedExoticComponent<CombineProps$1D>;

declare const Icon$4I: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4H: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1L = typeof Icon$4I & {
    Avatar: typeof Avatar$1K;
    Color: typeof Icon$4J;
    Combine: typeof Combine$1D;
    Text: typeof Icon$4H;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1K: CompoundedIcon$1L;

type AvatarProps$1J = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1J: React__default.NamedExoticComponent<AvatarProps$1J>;

interface CombineProps$1C extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1C: React__default.NamedExoticComponent<CombineProps$1C>;

declare const Icon$4G: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4F: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1K = typeof Icon$4G & {
    Avatar: typeof Avatar$1J;
    Combine: typeof Combine$1C;
    Text: typeof Icon$4F;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1J: CompoundedIcon$1K;

type AvatarProps$1I = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1I: React__default.NamedExoticComponent<AvatarProps$1I>;

declare const Icon$4E: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1B extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1B: React__default.NamedExoticComponent<CombineProps$1B>;

declare const Icon$4D: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4C: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1J = typeof Icon$4D & {
    Avatar: typeof Avatar$1I;
    Color: typeof Icon$4E;
    Combine: typeof Combine$1B;
    Text: typeof Icon$4C;
    colorPrimary: string;
    title: string;
};
declare const Icons$1I: CompoundedIcon$1J;

type AvatarProps$1H = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1H: React__default.NamedExoticComponent<AvatarProps$1H>;

declare const Icon$4B: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1A extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1A: React__default.NamedExoticComponent<CombineProps$1A>;

declare const Icon$4A: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4z: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1I = typeof Icon$4A & {
    Avatar: typeof Avatar$1H;
    Color: typeof Icon$4B;
    Combine: typeof Combine$1A;
    Text: typeof Icon$4z;
    colorPrimary: string;
    title: string;
};
declare const Icons$1H: CompoundedIcon$1I;

type AvatarProps$1G = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1G: React__default.NamedExoticComponent<AvatarProps$1G>;

declare const Icon$4y: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1z extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1z: React__default.NamedExoticComponent<CombineProps$1z>;

declare const Icon$4x: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4w: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1H = typeof Icon$4x & {
    Avatar: typeof Avatar$1G;
    Color: typeof Icon$4y;
    Combine: typeof Combine$1z;
    Text: typeof Icon$4w;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1G: CompoundedIcon$1H;

type AvatarProps$1F = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1F: React__default.NamedExoticComponent<AvatarProps$1F>;

type CombineProps$1y = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1y: React__default.NamedExoticComponent<CombineProps$1y>;

declare const Icon$4v: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4u: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1G = typeof Icon$4v & {
    Avatar: typeof Avatar$1F;
    Combine: typeof Combine$1y;
    Text: typeof Icon$4u;
    colorPrimary: string;
    title: string;
};
declare const Icons$1F: CompoundedIcon$1G;

type AvatarProps$1E = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1E: React__default.NamedExoticComponent<AvatarProps$1E>;

declare const Icon$4t: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1x extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1x: React__default.NamedExoticComponent<CombineProps$1x>;

declare const Icon$4s: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4r: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1F = typeof Icon$4s & {
    Avatar: typeof Avatar$1E;
    Color: typeof Icon$4t;
    Combine: typeof Combine$1x;
    Text: typeof Icon$4r;
    colorPrimary: string;
    title: string;
};
declare const Icons$1E: CompoundedIcon$1F;

type AvatarProps$1D = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1D: React__default.NamedExoticComponent<AvatarProps$1D>;

type CombineProps$1w = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1w: React__default.NamedExoticComponent<CombineProps$1w>;

declare const Icon$4q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4p: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1E = typeof Icon$4q & {
    Avatar: typeof Avatar$1D;
    Combine: typeof Combine$1w;
    Text: typeof Icon$4p;
    colorPrimary: string;
    title: string;
};
declare const Icons$1D: CompoundedIcon$1E;

type AvatarProps$1C = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1C: React__default.NamedExoticComponent<AvatarProps$1C>;

type CombineProps$1v = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1v: React__default.NamedExoticComponent<CombineProps$1v>;

declare const Icon$4o: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4n: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1D = typeof Icon$4o & {
    Avatar: typeof Avatar$1C;
    Combine: typeof Combine$1v;
    Text: typeof Icon$4n;
    colorPrimary: string;
    title: string;
};
declare const Icons$1C: CompoundedIcon$1D;

type AvatarProps$1B = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1B: React__default.NamedExoticComponent<AvatarProps$1B>;

type CombineProps$1u = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1u: React__default.NamedExoticComponent<CombineProps$1u>;

declare const Icon$4m: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4l: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1C = typeof Icon$4m & {
    Avatar: typeof Avatar$1B;
    Combine: typeof Combine$1u;
    Text: typeof Icon$4l;
    colorPrimary: string;
    title: string;
};
declare const Icons$1B: CompoundedIcon$1C;

type AvatarProps$1A = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1A: React__default.NamedExoticComponent<AvatarProps$1A>;

declare const Icon$4k: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1t extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1t: React__default.NamedExoticComponent<CombineProps$1t>;

declare const Icon$4j: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4i: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1B = typeof Icon$4j & {
    Avatar: typeof Avatar$1A;
    Color: typeof Icon$4k;
    Combine: typeof Combine$1t;
    Text: typeof Icon$4i;
    colorPrimary: string;
    title: string;
};
declare const Icons$1A: CompoundedIcon$1B;

type AvatarProps$1z = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1z: React__default.NamedExoticComponent<AvatarProps$1z>;

interface CombineProps$1s extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'mono' | 'color';
}
declare const Combine$1s: React__default.NamedExoticComponent<CombineProps$1s>;

declare const Icon$4h: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4g: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1A = typeof Icon$4h & {
    Avatar: typeof Avatar$1z;
    Combine: typeof Combine$1s;
    Text: typeof Icon$4g;
    colorPrimary: string;
    title: string;
};
declare const Icons$1z: CompoundedIcon$1A;

type AvatarProps$1y = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1y: React__default.NamedExoticComponent<AvatarProps$1y>;

declare const Icon$4f: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4e: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4d: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1r extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1r: React__default.NamedExoticComponent<CombineProps$1r>;

declare const Icon$4c: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4b: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1z = typeof Icon$4c & {
    Avatar: typeof Avatar$1y;
    Brand: typeof Icon$4e;
    BrandColor: typeof Icon$4f;
    Color: typeof Icon$4d;
    Combine: typeof Combine$1r;
    Text: typeof Icon$4b;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1y: CompoundedIcon$1z;

type AvatarProps$1x = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1x: React__default.NamedExoticComponent<AvatarProps$1x>;

declare const Icon$4a: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1q extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1q: React__default.NamedExoticComponent<CombineProps$1q>;

declare const Icon$49: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$48: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1y = typeof Icon$49 & {
    Avatar: typeof Avatar$1x;
    Color: typeof Icon$4a;
    Combine: typeof Combine$1q;
    Text: typeof Icon$48;
    colorPrimary: string;
    title: string;
};
declare const Icons$1x: CompoundedIcon$1y;

type AvatarProps$1w = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1w: React__default.NamedExoticComponent<AvatarProps$1w>;

type CombineProps$1p = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1p: React__default.NamedExoticComponent<CombineProps$1p>;

declare const Icon$47: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$46: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1x = typeof Icon$47 & {
    Avatar: typeof Avatar$1w;
    Combine: typeof Combine$1p;
    Text: typeof Icon$46;
    colorPrimary: string;
    title: string;
};
declare const Icons$1w: CompoundedIcon$1x;

type AvatarProps$1v = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1v: React__default.NamedExoticComponent<AvatarProps$1v>;

declare const Icon$45: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1o extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1o: React__default.NamedExoticComponent<CombineProps$1o>;

declare const Icon$44: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$43: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1w = typeof Icon$44 & {
    Avatar: typeof Avatar$1v;
    Color: typeof Icon$45;
    Combine: typeof Combine$1o;
    Text: typeof Icon$43;
    colorPrimary: string;
    title: string;
};
declare const Icons$1v: CompoundedIcon$1w;

type AvatarProps$1u = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1u: React__default.NamedExoticComponent<AvatarProps$1u>;

type CombineProps$1n = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1n: React__default.NamedExoticComponent<CombineProps$1n>;

declare const Icon$42: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$41: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1v = typeof Icon$42 & {
    Avatar: typeof Avatar$1u;
    Combine: typeof Combine$1n;
    Text: typeof Icon$41;
    colorPrimary: string;
    title: string;
};
declare const Icons$1u: CompoundedIcon$1v;

type AvatarProps$1t = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1t: React__default.NamedExoticComponent<AvatarProps$1t>;

declare const Icon$40: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1m extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1m: React__default.NamedExoticComponent<CombineProps$1m>;

declare const Icon$3$: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3_: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1u = typeof Icon$3$ & {
    Avatar: typeof Avatar$1t;
    Color: typeof Icon$40;
    Combine: typeof Combine$1m;
    Text: typeof Icon$3_;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1t: CompoundedIcon$1u;

type AvatarProps$1s = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1s: React__default.NamedExoticComponent<AvatarProps$1s>;

declare const Icon$3Z: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1l extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1l: React__default.NamedExoticComponent<CombineProps$1l>;

declare const Icon$3Y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3X: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1t = typeof Icon$3Y & {
    Avatar: typeof Avatar$1s;
    Color: typeof Icon$3Z;
    Combine: typeof Combine$1l;
    Text: typeof Icon$3X;
    colorPrimary: string;
    title: string;
};
declare const Icons$1s: CompoundedIcon$1t;

type AvatarProps$1r = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1r: React__default.NamedExoticComponent<AvatarProps$1r>;

declare const Icon$3W: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1k extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1k: React__default.NamedExoticComponent<CombineProps$1k>;

declare const Icon$3V: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3U: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1s = typeof Icon$3V & {
    Avatar: typeof Avatar$1r;
    Color: typeof Icon$3W;
    Combine: typeof Combine$1k;
    Text: typeof Icon$3U;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1r: CompoundedIcon$1s;

type AvatarProps$1q = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1q: React__default.NamedExoticComponent<AvatarProps$1q>;

declare const Icon$3T: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1j extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1j: React__default.NamedExoticComponent<CombineProps$1j>;

declare const Icon$3S: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3R: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1r = typeof Icon$3S & {
    Avatar: typeof Avatar$1q;
    Color: typeof Icon$3T;
    Combine: typeof Combine$1j;
    Text: typeof Icon$3R;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1q: CompoundedIcon$1r;

type AvatarProps$1p = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1p: React__default.NamedExoticComponent<AvatarProps$1p>;

type CombineProps$1i = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1i: React__default.NamedExoticComponent<CombineProps$1i>;

declare const Icon$3Q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3P: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1q = typeof Icon$3Q & {
    Avatar: typeof Avatar$1p;
    Combine: typeof Combine$1i;
    Text: typeof Icon$3P;
    colorPrimary: string;
    title: string;
};
declare const Icons$1p: CompoundedIcon$1q;

type AvatarProps$1o = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1o: React__default.NamedExoticComponent<AvatarProps$1o>;

declare const Icon$3O: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1h extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1h: React__default.NamedExoticComponent<CombineProps$1h>;

declare const Icon$3N: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3M: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1p = typeof Icon$3N & {
    Avatar: typeof Avatar$1o;
    Color: typeof Icon$3O;
    Combine: typeof Combine$1h;
    Text: typeof Icon$3M;
    colorPrimary: string;
    title: string;
};
declare const Icons$1o: CompoundedIcon$1p;

type AvatarProps$1n = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1n: React__default.NamedExoticComponent<AvatarProps$1n>;

declare const Icon$3L: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1g extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1g: React__default.NamedExoticComponent<CombineProps$1g>;

declare const Icon$3K: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3J: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1o = typeof Icon$3K & {
    Avatar: typeof Avatar$1n;
    Color: typeof Icon$3L;
    Combine: typeof Combine$1g;
    Text: typeof Icon$3J;
    colorPrimary: string;
    title: string;
};
declare const Icons$1n: CompoundedIcon$1o;

type AvatarProps$1m = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1m: React__default.NamedExoticComponent<AvatarProps$1m>;

declare const Icon$3I: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3H: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1n = typeof Icon$3I & {
    Avatar: typeof Avatar$1m;
    Text: typeof Icon$3H;
    colorPrimary: string;
    title: string;
};
declare const Icons$1m: CompoundedIcon$1n;

type AvatarProps$1l = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1l: React__default.NamedExoticComponent<AvatarProps$1l>;

type CombineProps$1f = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1f: React__default.NamedExoticComponent<CombineProps$1f>;

declare const Icon$3G: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3F: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1m = typeof Icon$3G & {
    Avatar: typeof Avatar$1l;
    Combine: typeof Combine$1f;
    Text: typeof Icon$3F;
    colorPrimary: string;
    title: string;
};
declare const Icons$1l: CompoundedIcon$1m;

type AvatarProps$1k = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1k: React__default.NamedExoticComponent<AvatarProps$1k>;

type CombineProps$1e = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1e: React__default.NamedExoticComponent<CombineProps$1e>;

declare const Icon$3E: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3D: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1l = typeof Icon$3E & {
    Avatar: typeof Avatar$1k;
    Combine: typeof Combine$1e;
    Text: typeof Icon$3D;
    colorPrimary: string;
    title: string;
};
declare const Icons$1k: CompoundedIcon$1l;

type AvatarProps$1j = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1j: React__default.NamedExoticComponent<AvatarProps$1j>;

type CombineProps$1d = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1d: React__default.NamedExoticComponent<CombineProps$1d>;

declare const Icon$3C: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3B: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1k = typeof Icon$3C & {
    Avatar: typeof Avatar$1j;
    Combine: typeof Combine$1d;
    Text: typeof Icon$3B;
    colorPrimary: string;
    title: string;
};
declare const Icons$1j: CompoundedIcon$1k;

type AvatarProps$1i = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1i: React__default.NamedExoticComponent<AvatarProps$1i>;

declare const Icon$3A: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1c extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1c: React__default.NamedExoticComponent<CombineProps$1c>;

declare const Icon$3z: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3y: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1j = typeof Icon$3z & {
    Avatar: typeof Avatar$1i;
    Color: typeof Icon$3A;
    Combine: typeof Combine$1c;
    Text: typeof Icon$3y;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1i: CompoundedIcon$1j;

type AvatarProps$1h = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1h: React__default.NamedExoticComponent<AvatarProps$1h>;

type CombineProps$1b = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$1b: React__default.NamedExoticComponent<CombineProps$1b>;

declare const Icon$3x: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3w: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1i = typeof Icon$3x & {
    Avatar: typeof Avatar$1h;
    Combine: typeof Combine$1b;
    Text: typeof Icon$3w;
    colorPrimary: string;
    title: string;
};
declare const Icons$1h: CompoundedIcon$1i;

type AvatarProps$1g = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1g: React__default.NamedExoticComponent<AvatarProps$1g>;

declare const Icon$3v: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$1a extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$1a: React__default.NamedExoticComponent<CombineProps$1a>;

declare const Icon$3u: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3t: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1h = typeof Icon$3u & {
    Avatar: typeof Avatar$1g;
    Color: typeof Icon$3v;
    Combine: typeof Combine$1a;
    Text: typeof Icon$3t;
    colorPrimary: string;
    title: string;
};
declare const Icons$1g: CompoundedIcon$1h;

type AvatarProps$1f = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1f: React__default.NamedExoticComponent<AvatarProps$1f>;

declare const Icon$3s: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$19 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$19: React__default.NamedExoticComponent<CombineProps$19>;

declare const Icon$3r: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3q: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1g = typeof Icon$3r & {
    Avatar: typeof Avatar$1f;
    Color: typeof Icon$3s;
    Combine: typeof Combine$19;
    Text: typeof Icon$3q;
    colorPrimary: string;
    title: string;
};
declare const Icons$1f: CompoundedIcon$1g;

type AvatarProps$1e = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1e: React__default.NamedExoticComponent<AvatarProps$1e>;

declare const Icon$3p: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$18 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$18: React__default.NamedExoticComponent<CombineProps$18>;

declare const Icon$3o: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3n: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1f = typeof Icon$3o & {
    Avatar: typeof Avatar$1e;
    Color: typeof Icon$3p;
    Combine: typeof Combine$18;
    Text: typeof Icon$3n;
    colorPrimary: string;
    title: string;
};
declare const Icons$1e: CompoundedIcon$1f;

type AvatarProps$1d = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1d: React__default.NamedExoticComponent<AvatarProps$1d>;

type CombineProps$17 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$17: React__default.NamedExoticComponent<CombineProps$17>;

declare const Icon$3m: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3l: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1e = typeof Icon$3m & {
    Avatar: typeof Avatar$1d;
    Combine: typeof Combine$17;
    Text: typeof Icon$3l;
    colorPrimary: string;
    title: string;
};
declare const Icons$1d: CompoundedIcon$1e;

interface AvatarProps$1c extends Omit<RNIconAvatarProps$1, 'Icon'> {
    type?: 'normal' | 'gpt3' | 'gpt4' | 'gpt5' | 'o1' | 'o3' | 'oss' | 'platform';
}
declare const Avatar$1c: React.NamedExoticComponent<AvatarProps$1c>;

type CombineProps$16 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$16: React__default.NamedExoticComponent<CombineProps$16>;

declare const Icon$3k: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3j: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1d = typeof Icon$3k & {
    Avatar: typeof Avatar$1c;
    Combine: typeof Combine$16;
    Text: typeof Icon$3j;
    colorGpt3: string;
    colorGpt4: string;
    colorGpt5?: string;
    colorO1: string;
    colorO3: string;
    colorOss?: string;
    colorPlatform?: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$1c: CompoundedIcon$1d;

type AvatarProps$1b = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1b: React__default.NamedExoticComponent<AvatarProps$1b>;

declare const Icon$3i: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$15 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$15: React__default.NamedExoticComponent<CombineProps$15>;

declare const Icon$3h: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3g: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1c = typeof Icon$3h & {
    Avatar: typeof Avatar$1b;
    Color: typeof Icon$3i;
    Combine: typeof Combine$15;
    Text: typeof Icon$3g;
    colorPrimary: string;
    title: string;
};
declare const Icons$1b: CompoundedIcon$1c;

type AvatarProps$1a = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1a: React__default.NamedExoticComponent<AvatarProps$1a>;

interface CombineProps$14 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'mono' | 'color';
}
declare const Combine$14: React__default.NamedExoticComponent<CombineProps$14>;

declare const Icon$3f: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3e: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1b = typeof Icon$3f & {
    Avatar: typeof Avatar$1a;
    Combine: typeof Combine$14;
    Text: typeof Icon$3e;
    colorPrimary: string;
    title: string;
};
declare const Icons$1a: CompoundedIcon$1b;

type AvatarProps$19 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$19: React__default.NamedExoticComponent<AvatarProps$19>;

type CombineProps$13 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$13: React__default.NamedExoticComponent<CombineProps$13>;

declare const Icon$3d: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$3c: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1a = typeof Icon$3d & {
    Avatar: typeof Avatar$19;
    Combine: typeof Combine$13;
    Text: typeof Icon$3c;
    colorPrimary: string;
    title: string;
};
declare const Icons$19: CompoundedIcon$1a;

type AvatarProps$18 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$18: React__default.NamedExoticComponent<AvatarProps$18>;

declare const Icon$3b: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$12 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$12: React__default.NamedExoticComponent<CombineProps$12>;

declare const Icon$3a: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$39: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$19 = typeof Icon$3a & {
    Avatar: typeof Avatar$18;
    Color: typeof Icon$3b;
    Combine: typeof Combine$12;
    Text: typeof Icon$39;
    colorPrimary: string;
    title: string;
};
declare const Icons$18: CompoundedIcon$19;

type AvatarProps$17 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$17: React__default.NamedExoticComponent<AvatarProps$17>;

type CombineProps$11 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$11: React__default.NamedExoticComponent<CombineProps$11>;

declare const Icon$38: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$37: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$18 = typeof Icon$38 & {
    Avatar: typeof Avatar$17;
    Combine: typeof Combine$11;
    Text: typeof Icon$37;
    colorPrimary: string;
    title: string;
};
declare const Icons$17: CompoundedIcon$18;

type AvatarProps$16 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$16: React__default.NamedExoticComponent<AvatarProps$16>;

declare const Icon$36: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$10 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$10: React__default.NamedExoticComponent<CombineProps$10>;

declare const Icon$35: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$34: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$17 = typeof Icon$35 & {
    Avatar: typeof Avatar$16;
    Color: typeof Icon$36;
    Combine: typeof Combine$10;
    Text: typeof Icon$34;
    colorPrimary: string;
    title: string;
};
declare const Icons$16: CompoundedIcon$17;

type AvatarProps$15 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$15: React__default.NamedExoticComponent<AvatarProps$15>;

declare const Icon$33: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$$ extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$$: React__default.NamedExoticComponent<CombineProps$$>;

declare const Icon$32: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$31: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$16 = typeof Icon$32 & {
    Avatar: typeof Avatar$15;
    Color: typeof Icon$33;
    Combine: typeof Combine$$;
    Text: typeof Icon$31;
    colorPrimary: string;
    title: string;
};
declare const Icons$15: CompoundedIcon$16;

type AvatarProps$14 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$14: React__default.NamedExoticComponent<AvatarProps$14>;

type CombineProps$_ = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$_: React__default.NamedExoticComponent<CombineProps$_>;

declare const Icon$30: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2$: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$15 = typeof Icon$30 & {
    Avatar: typeof Avatar$14;
    Combine: typeof Combine$_;
    Text: typeof Icon$2$;
    colorPrimary: string;
    title: string;
};
declare const Icons$14: CompoundedIcon$15;

type AvatarProps$13 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$13: React__default.NamedExoticComponent<AvatarProps$13>;

type CombineProps$Z = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$Z: React__default.NamedExoticComponent<CombineProps$Z>;

declare const Icon$2_: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2Z: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$14 = typeof Icon$2_ & {
    Avatar: typeof Avatar$13;
    Combine: typeof Combine$Z;
    Text: typeof Icon$2Z;
    colorPrimary: string;
    title: string;
};
declare const Icons$13: CompoundedIcon$14;

type AvatarProps$12 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$12: React__default.NamedExoticComponent<AvatarProps$12>;

declare const Icon$2Y: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$Y extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$Y: React__default.NamedExoticComponent<CombineProps$Y>;

declare const Icon$2X: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2W: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$13 = typeof Icon$2X & {
    Avatar: typeof Avatar$12;
    Color: typeof Icon$2Y;
    Combine: typeof Combine$Y;
    Text: typeof Icon$2W;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$12: CompoundedIcon$13;

type AvatarProps$11 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$11: React__default.NamedExoticComponent<AvatarProps$11>;

declare const Icon$2V: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$X extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$X: React__default.NamedExoticComponent<CombineProps$X>;

declare const Icon$2U: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2T: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$12 = typeof Icon$2U & {
    Avatar: typeof Avatar$11;
    Color: typeof Icon$2V;
    Combine: typeof Combine$X;
    Text: typeof Icon$2T;
    colorPrimary: string;
    title: string;
};
declare const Icons$11: CompoundedIcon$12;

type AvatarProps$10 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$10: React__default.NamedExoticComponent<AvatarProps$10>;

declare const Icon$2S: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$W extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$W: React__default.NamedExoticComponent<CombineProps$W>;

declare const Icon$2R: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2Q: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$11 = typeof Icon$2R & {
    Avatar: typeof Avatar$10;
    Color: typeof Icon$2S;
    Combine: typeof Combine$W;
    Text: typeof Icon$2Q;
    colorPrimary: string;
    title: string;
};
declare const Icons$10: CompoundedIcon$11;

type AvatarProps$$ = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$$: React__default.NamedExoticComponent<AvatarProps$$>;

type CombineProps$V = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$V: React__default.NamedExoticComponent<CombineProps$V>;

declare const Icon$2P: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2O: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$10 = typeof Icon$2P & {
    Avatar: typeof Avatar$$;
    Combine: typeof Combine$V;
    Text: typeof Icon$2O;
    colorPrimary: string;
    title: string;
};
declare const Icons$$: CompoundedIcon$10;

type AvatarProps$_ = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$_: React__default.NamedExoticComponent<AvatarProps$_>;

declare const Icon$2N: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$U extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$U: React__default.NamedExoticComponent<CombineProps$U>;

declare const Icon$2M: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2L: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2K: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$$ = typeof Icon$2M & {
    Avatar: typeof Avatar$_;
    Color: typeof Icon$2N;
    Combine: typeof Combine$U;
    Text: typeof Icon$2L;
    TextCn: typeof Icon$2K;
    colorPrimary: string;
    title: string;
};
declare const Icons$_: CompoundedIcon$$;

type AvatarProps$Z = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$Z: React__default.NamedExoticComponent<AvatarProps$Z>;

declare const Icon$2J: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$T extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$T: React__default.NamedExoticComponent<CombineProps$T>;

declare const Icon$2I: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2H: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$_ = typeof Icon$2I & {
    Avatar: typeof Avatar$Z;
    Color: typeof Icon$2J;
    Combine: typeof Combine$T;
    Text: typeof Icon$2H;
    colorPrimary: string;
    title: string;
};
declare const Icons$Z: CompoundedIcon$_;

type AvatarProps$Y = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$Y: React__default.NamedExoticComponent<AvatarProps$Y>;

declare const Icon$2G: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$S extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$S: React__default.NamedExoticComponent<CombineProps$S>;

declare const Icon$2F: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2E: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$Z = typeof Icon$2F & {
    Avatar: typeof Avatar$Y;
    Color: typeof Icon$2G;
    Combine: typeof Combine$S;
    Text: typeof Icon$2E;
    colorPrimary: string;
    title: string;
};
declare const Icons$Y: CompoundedIcon$Z;

type AvatarProps$X = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$X: React__default.NamedExoticComponent<AvatarProps$X>;

declare const Icon$2D: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$R extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$R: React__default.NamedExoticComponent<CombineProps$R>;

declare const Icon$2C: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2B: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$Y = typeof Icon$2C & {
    Avatar: typeof Avatar$X;
    Color: typeof Icon$2D;
    Combine: typeof Combine$R;
    Text: typeof Icon$2B;
    colorPrimary: string;
    title: string;
};
declare const Icons$X: CompoundedIcon$Y;

type AvatarProps$W = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$W: React__default.NamedExoticComponent<AvatarProps$W>;

declare const Icon$2A: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$Q extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$Q: React__default.NamedExoticComponent<CombineProps$Q>;

declare const Icon$2z: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2y: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$X = typeof Icon$2z & {
    Avatar: typeof Avatar$W;
    Color: typeof Icon$2A;
    Combine: typeof Combine$Q;
    Text: typeof Icon$2y;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$W: CompoundedIcon$X;

type AvatarProps$V = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$V: React__default.NamedExoticComponent<AvatarProps$V>;

type CombineProps$P = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$P: React__default.NamedExoticComponent<CombineProps$P>;

declare const Icon$2x: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2w: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$W = typeof Icon$2x & {
    Avatar: typeof Avatar$V;
    Combine: typeof Combine$P;
    Text: typeof Icon$2w;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$V: CompoundedIcon$W;

type AvatarProps$U = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$U: React__default.NamedExoticComponent<AvatarProps$U>;

type CombineProps$O = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$O: React__default.NamedExoticComponent<CombineProps$O>;

declare const Icon$2v: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2u: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$V = typeof Icon$2v & {
    Avatar: typeof Avatar$U;
    Combine: typeof Combine$O;
    Text: typeof Icon$2u;
    colorPrimary: string;
    title: string;
};
declare const Icons$U: CompoundedIcon$V;

type AvatarProps$T = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$T: React__default.NamedExoticComponent<AvatarProps$T>;

declare const Icon$2t: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2s: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$U = typeof Icon$2s & {
    Avatar: typeof Avatar$T;
    Brand: typeof Icon$2t;
    colorPrimary: string;
    title: string;
};
declare const Icons$T: CompoundedIcon$U;

type AvatarProps$S = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$S: React__default.NamedExoticComponent<AvatarProps$S>;

declare const Icon$2r: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$N extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$N: React__default.NamedExoticComponent<CombineProps$N>;

declare const Icon$2q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2p: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$T = typeof Icon$2q & {
    Avatar: typeof Avatar$S;
    Color: typeof Icon$2r;
    Combine: typeof Combine$N;
    Text: typeof Icon$2p;
    colorPrimary: string;
    title: string;
};
declare const Icons$S: CompoundedIcon$T;

type AvatarProps$R = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$R: React__default.NamedExoticComponent<AvatarProps$R>;

declare const Icon$2o: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$M extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$M: React__default.NamedExoticComponent<CombineProps$M>;

declare const Icon$2n: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2m: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$S = typeof Icon$2n & {
    Avatar: typeof Avatar$R;
    Color: typeof Icon$2o;
    Combine: typeof Combine$M;
    Text: typeof Icon$2m;
    colorPrimary: string;
    title: string;
};
declare const Icons$R: CompoundedIcon$S;

type AvatarProps$Q = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$Q: React__default.NamedExoticComponent<AvatarProps$Q>;

type CombineProps$L = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$L: React__default.NamedExoticComponent<CombineProps$L>;

declare const Icon$2l: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2k: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$R = typeof Icon$2l & {
    Avatar: typeof Avatar$Q;
    Combine: typeof Combine$L;
    Text: typeof Icon$2k;
    colorPrimary: string;
    title: string;
};
declare const Icons$Q: CompoundedIcon$R;

type AvatarProps$P = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$P: React__default.NamedExoticComponent<AvatarProps$P>;

declare const Icon$2j: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$K extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$K: React__default.NamedExoticComponent<CombineProps$K>;

declare const Icon$2i: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2h: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$Q = typeof Icon$2i & {
    Avatar: typeof Avatar$P;
    Color: typeof Icon$2j;
    Combine: typeof Combine$K;
    Text: typeof Icon$2h;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$P: CompoundedIcon$Q;

type AvatarProps$O = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$O: React__default.NamedExoticComponent<AvatarProps$O>;

declare const Icon$2g: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$J extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$J: React__default.NamedExoticComponent<CombineProps$J>;

declare const Icon$2f: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2e: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$P = typeof Icon$2f & {
    Avatar: typeof Avatar$O;
    Color: typeof Icon$2g;
    Combine: typeof Combine$J;
    Text: typeof Icon$2e;
    colorPrimary: string;
    title: string;
};
declare const Icons$O: CompoundedIcon$P;

type AvatarProps$N = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$N: React__default.NamedExoticComponent<AvatarProps$N>;

declare const Icon$2d: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$I extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$I: React__default.NamedExoticComponent<CombineProps$I>;

declare const Icon$2c: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$2b: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$O = typeof Icon$2c & {
    Avatar: typeof Avatar$N;
    Color: typeof Icon$2d;
    Combine: typeof Combine$I;
    Text: typeof Icon$2b;
    colorPrimary: string;
    title: string;
};
declare const Icons$N: CompoundedIcon$O;

type AvatarProps$M = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$M: React__default.NamedExoticComponent<AvatarProps$M>;

type CombineProps$H = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$H: React__default.NamedExoticComponent<CombineProps$H>;

declare const Icon$2a: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$29: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$N = typeof Icon$2a & {
    Avatar: typeof Avatar$M;
    Combine: typeof Combine$H;
    Text: typeof Icon$29;
    colorPrimary: string;
    title: string;
};
declare const Icons$M: CompoundedIcon$N;

type AvatarProps$L = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$L: React__default.NamedExoticComponent<AvatarProps$L>;

declare const Icon$28: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$27: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$26: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$G extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$G: React__default.NamedExoticComponent<CombineProps$G>;

declare const Icon$25: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$24: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$M = typeof Icon$25 & {
    Avatar: typeof Avatar$L;
    Brand: typeof Icon$27;
    BrandColor: typeof Icon$28;
    Color: typeof Icon$26;
    Combine: typeof Combine$G;
    Text: typeof Icon$24;
    colorPrimary: string;
    title: string;
};
declare const Icons$L: CompoundedIcon$M;

type AvatarProps$K = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$K: React__default.NamedExoticComponent<AvatarProps$K>;

declare const Icon$23: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$F extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$F: React__default.NamedExoticComponent<CombineProps$F>;

declare const Icon$22: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$21: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$L = typeof Icon$22 & {
    Avatar: typeof Avatar$K;
    Color: typeof Icon$23;
    Combine: typeof Combine$F;
    Text: typeof Icon$21;
    colorPrimary: string;
    title: string;
};
declare const Icons$K: CompoundedIcon$L;

type AvatarProps$J = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$J: React__default.NamedExoticComponent<AvatarProps$J>;

declare const Icon$20: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$E extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$E: React__default.NamedExoticComponent<CombineProps$E>;

declare const Icon$1$: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1_: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$K = typeof Icon$1$ & {
    Avatar: typeof Avatar$J;
    Color: typeof Icon$20;
    Combine: typeof Combine$E;
    Text: typeof Icon$1_;
    colorPrimary: string;
    title: string;
};
declare const Icons$J: CompoundedIcon$K;

type AvatarProps$I = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$I: React__default.NamedExoticComponent<AvatarProps$I>;

declare const Icon$1Z: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$D extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$D: React__default.NamedExoticComponent<CombineProps$D>;

declare const Icon$1Y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1X: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$J = typeof Icon$1Y & {
    Avatar: typeof Avatar$I;
    Color: typeof Icon$1Z;
    Combine: typeof Combine$D;
    Text: typeof Icon$1X;
    colorPrimary: string;
    title: string;
};
declare const Icons$I: CompoundedIcon$J;

type AvatarProps$H = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$H: React__default.NamedExoticComponent<AvatarProps$H>;

declare const Icon$1W: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$C extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$C: React__default.NamedExoticComponent<CombineProps$C>;

declare const Icon$1V: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1U: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$I = typeof Icon$1V & {
    Avatar: typeof Avatar$H;
    Color: typeof Icon$1W;
    Combine: typeof Combine$C;
    Text: typeof Icon$1U;
    colorPrimary: string;
    title: string;
};
declare const Icons$H: CompoundedIcon$I;

type AvatarProps$G = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$G: React__default.NamedExoticComponent<AvatarProps$G>;

declare const Icon$1T: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$B extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$B: React__default.NamedExoticComponent<CombineProps$B>;

declare const Icon$1S: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1R: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$H = typeof Icon$1S & {
    Avatar: typeof Avatar$G;
    Color: typeof Icon$1T;
    Combine: typeof Combine$B;
    Text: typeof Icon$1R;
    colorPrimary: string;
    title: string;
};
declare const Icons$G: CompoundedIcon$H;

type AvatarProps$F = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$F: React__default.NamedExoticComponent<AvatarProps$F>;

declare const Icon$1Q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1P: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1O: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$A extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$A: React__default.NamedExoticComponent<CombineProps$A>;

declare const Icon$1N: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$G = typeof Icon$1N & {
    Avatar: typeof Avatar$F;
    Brand: typeof Icon$1P;
    BrandColor: typeof Icon$1Q;
    Color: typeof Icon$1O;
    Combine: typeof Combine$A;
    Text: typeof Icon$9z;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$F: CompoundedIcon$G;

type AvatarProps$E = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$E: React__default.NamedExoticComponent<AvatarProps$E>;

declare const Icon$1M: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$z extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$z: React__default.NamedExoticComponent<CombineProps$z>;

declare const Icon$1L: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1K: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$F = typeof Icon$1L & {
    Avatar: typeof Avatar$E;
    Color: typeof Icon$1M;
    Combine: typeof Combine$z;
    Text: typeof Icon$1K;
    colorPrimary: string;
    title: string;
};
declare const Icons$E: CompoundedIcon$F;

type AvatarProps$D = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$D: React__default.NamedExoticComponent<AvatarProps$D>;

declare const Icon$1J: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$y extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$y: React__default.NamedExoticComponent<CombineProps$y>;

declare const Icon$1I: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1H: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$E = typeof Icon$1I & {
    Avatar: typeof Avatar$D;
    Color: typeof Icon$1J;
    Combine: typeof Combine$y;
    Text: typeof Icon$1H;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$D: CompoundedIcon$E;

type AvatarProps$C = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$C: React__default.NamedExoticComponent<AvatarProps$C>;

type CombineProps$x = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$x: React__default.NamedExoticComponent<CombineProps$x>;

declare const Icon$1G: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1F: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$D = typeof Icon$1G & {
    Avatar: typeof Avatar$C;
    Combine: typeof Combine$x;
    Text: typeof Icon$1F;
    colorPrimary: string;
    title: string;
};
declare const Icons$C: CompoundedIcon$D;

type AvatarProps$B = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$B: React__default.NamedExoticComponent<AvatarProps$B>;

type CombineProps$w = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$w: React__default.NamedExoticComponent<CombineProps$w>;

declare const Icon$1E: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1D: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$C = typeof Icon$1E & {
    Avatar: typeof Avatar$B;
    Combine: typeof Combine$w;
    Text: typeof Icon$1D;
    colorPrimary: string;
    title: string;
};
declare const Icons$B: CompoundedIcon$C;

type AvatarProps$A = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$A: React__default.NamedExoticComponent<AvatarProps$A>;

declare const Icon$1C: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$v extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$v: React__default.NamedExoticComponent<CombineProps$v>;

declare const Icon$1B: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1A: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$B = typeof Icon$1B & {
    Avatar: typeof Avatar$A;
    Color: typeof Icon$1C;
    Combine: typeof Combine$v;
    Text: typeof Icon$1A;
    colorPrimary: string;
    title: string;
};
declare const Icons$A: CompoundedIcon$B;

type AvatarProps$z = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$z: React__default.NamedExoticComponent<AvatarProps$z>;

declare const Icon$1z: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$u extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$u: React__default.NamedExoticComponent<CombineProps$u>;

declare const Icon$1y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1x: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$A = typeof Icon$1y & {
    Avatar: typeof Avatar$z;
    Color: typeof Icon$1z;
    Combine: typeof Combine$u;
    Text: typeof Icon$1x;
    colorPrimary: string;
    title: string;
};
declare const Icons$z: CompoundedIcon$A;

type AvatarProps$y = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$y: React__default.NamedExoticComponent<AvatarProps$y>;

declare const Icon$1w: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1v: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1u: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1t: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1s: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1r: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$z = typeof Icon$1t & {
    Avatar: typeof Avatar$y;
    Brand: typeof Icon$1v;
    BrandColor: typeof Icon$1w;
    Color: typeof Icon$1u;
    Text: typeof Icon$1s;
    TextCn: typeof Icon$1r;
    colorPrimary: string;
    title: string;
};
declare const Icons$y: CompoundedIcon$z;

type AvatarProps$x = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$x: React__default.NamedExoticComponent<AvatarProps$x>;

declare const Icon$1q: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$t extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$t: React__default.NamedExoticComponent<CombineProps$t>;

declare const Icon$1p: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1o: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$y = typeof Icon$1p & {
    Avatar: typeof Avatar$x;
    Color: typeof Icon$1q;
    Combine: typeof Combine$t;
    Text: typeof Icon$1o;
    colorPrimary: string;
    title: string;
};
declare const Icons$x: CompoundedIcon$y;

type AvatarProps$w = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$w: React__default.NamedExoticComponent<AvatarProps$w>;

declare const Icon$1n: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$s extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$s: React__default.NamedExoticComponent<CombineProps$s>;

declare const Icon$1m: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1l: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$x = typeof Icon$1m & {
    Avatar: typeof Avatar$w;
    Color: typeof Icon$1n;
    Combine: typeof Combine$s;
    Text: typeof Icon$1l;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$w: CompoundedIcon$x;

type AvatarProps$v = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$v: React__default.NamedExoticComponent<AvatarProps$v>;

declare const Icon$1k: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$r extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$r: React__default.NamedExoticComponent<CombineProps$r>;

declare const Icon$1j: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1i: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$w = typeof Icon$1j & {
    Avatar: typeof Avatar$v;
    Color: typeof Icon$1k;
    Combine: typeof Combine$r;
    Text: typeof Icon$1i;
    colorPrimary: string;
    title: string;
};
declare const Icons$v: CompoundedIcon$w;

type AvatarProps$u = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$u: React__default.NamedExoticComponent<AvatarProps$u>;

declare const Icon$1h: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1g: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1f: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$q extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$q: React__default.NamedExoticComponent<CombineProps$q>;

declare const Icon$1e: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1d: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$v = typeof Icon$1e & {
    Avatar: typeof Avatar$u;
    Brand: typeof Icon$1g;
    BrandColor: typeof Icon$1h;
    Color: typeof Icon$1f;
    Combine: typeof Combine$q;
    Text: typeof Icon$1d;
    colorPrimary: string;
    title: string;
};
declare const Icons$u: CompoundedIcon$v;

type AvatarProps$t = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$t: React__default.NamedExoticComponent<AvatarProps$t>;

type CombineProps$p = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$p: React__default.NamedExoticComponent<CombineProps$p>;

declare const Icon$1c: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$1b: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$u = typeof Icon$1c & {
    Avatar: typeof Avatar$t;
    Combine: typeof Combine$p;
    Text: typeof Icon$1b;
    colorPrimary: string;
    title: string;
};
declare const Icons$t: CompoundedIcon$u;

type AvatarProps$s = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$s: React__default.NamedExoticComponent<AvatarProps$s>;

declare const Icon$1a: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$o extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$o: React__default.NamedExoticComponent<CombineProps$o>;

declare const Icon$19: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$18: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$t = typeof Icon$19 & {
    Avatar: typeof Avatar$s;
    Color: typeof Icon$1a;
    Combine: typeof Combine$o;
    Text: typeof Icon$18;
    colorPrimary: string;
    title: string;
};
declare const Icons$s: CompoundedIcon$t;

type AvatarProps$r = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$r: React__default.NamedExoticComponent<AvatarProps$r>;

declare const Icon$17: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$n extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$n: React__default.NamedExoticComponent<CombineProps$n>;

declare const Icon$16: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$15: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$s = typeof Icon$16 & {
    Avatar: typeof Avatar$r;
    Color: typeof Icon$17;
    Combine: typeof Combine$n;
    Text: typeof Icon$15;
    colorPrimary: string;
    title: string;
};
declare const Icons$r: CompoundedIcon$s;

type AvatarProps$q = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$q: React__default.NamedExoticComponent<AvatarProps$q>;

declare const Icon$14: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$13: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$12: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$r = typeof Icon$13 & {
    Avatar: typeof Avatar$q;
    Color: typeof Icon$14;
    Text: typeof Icon$12;
    colorPrimary: string;
    title: string;
};
declare const Icons$q: CompoundedIcon$r;

type AvatarProps$p = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$p: React__default.NamedExoticComponent<AvatarProps$p>;

declare const Icon$11: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$m extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$m: React__default.NamedExoticComponent<CombineProps$m>;

declare const Icon$10: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$$: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$q = typeof Icon$10 & {
    Avatar: typeof Avatar$p;
    Color: typeof Icon$11;
    Combine: typeof Combine$m;
    Text: typeof Icon$$;
    colorPrimary: string;
    title: string;
};
declare const Icons$p: CompoundedIcon$q;

type AvatarProps$o = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$o: React__default.NamedExoticComponent<AvatarProps$o>;

declare const Icon$_: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$l extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$l: React__default.NamedExoticComponent<CombineProps$l>;

declare const Icon$Z: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$Y: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$p = typeof Icon$Z & {
    Avatar: typeof Avatar$o;
    Color: typeof Icon$_;
    Combine: typeof Combine$l;
    Text: typeof Icon$Y;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$o: CompoundedIcon$p;

type AvatarProps$n = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$n: React__default.NamedExoticComponent<AvatarProps$n>;

declare const Icon$X: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$o = typeof Icon$X & {
    Avatar: typeof Avatar$n;
    colorPrimary: string;
    title: string;
};
declare const Icons$n: CompoundedIcon$o;

type AvatarProps$m = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$m: React__default.NamedExoticComponent<AvatarProps$m>;

interface CombineProps$k extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$k: React__default.NamedExoticComponent<CombineProps$k>;

declare const Icon$W: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$V: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$n = typeof Icon$W & {
    Avatar: typeof Avatar$m;
    Combine: typeof Combine$k;
    Text: typeof Icon$V;
    colorPrimary: string;
    title: string;
};
declare const Icons$m: CompoundedIcon$n;

type AvatarProps$l = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$l: React__default.NamedExoticComponent<AvatarProps$l>;

type CombineProps$j = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$j: React__default.NamedExoticComponent<CombineProps$j>;

declare const Icon$U: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$T: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$m = typeof Icon$U & {
    Avatar: typeof Avatar$l;
    Combine: typeof Combine$j;
    Text: typeof Icon$T;
    colorPrimary: string;
    title: string;
};
declare const Icons$l: CompoundedIcon$m;

type AvatarProps$k = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$k: React__default.NamedExoticComponent<AvatarProps$k>;

declare const Icon$S: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$i extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$i: React__default.NamedExoticComponent<CombineProps$i>;

declare const Icon$R: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$Q: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$l = typeof Icon$R & {
    Avatar: typeof Avatar$k;
    Color: typeof Icon$S;
    Combine: typeof Combine$i;
    Text: typeof Icon$Q;
    colorPrimary: string;
    title: string;
};
declare const Icons$k: CompoundedIcon$l;

type AvatarProps$j = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$j: React__default.NamedExoticComponent<AvatarProps$j>;

declare const Icon$P: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$h extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$h: React__default.NamedExoticComponent<CombineProps$h>;

declare const Icon$O: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$N: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$k = typeof Icon$O & {
    Avatar: typeof Avatar$j;
    Color: typeof Icon$P;
    Combine: typeof Combine$h;
    Text: typeof Icon$N;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$j: CompoundedIcon$k;

type AvatarProps$i = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$i: React__default.NamedExoticComponent<AvatarProps$i>;

type CombineProps$g = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$g: React__default.NamedExoticComponent<CombineProps$g>;

declare const Icon$M: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$L: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$j = typeof Icon$M & {
    Avatar: typeof Avatar$i;
    Combine: typeof Combine$g;
    Text: typeof Icon$L;
    colorPrimary: string;
    title: string;
};
declare const Icons$i: CompoundedIcon$j;

type AvatarProps$h = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$h: React__default.NamedExoticComponent<AvatarProps$h>;

declare const Icon$K: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$f extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$f: React__default.NamedExoticComponent<CombineProps$f>;

declare const Icon$J: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$I: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$i = typeof Icon$J & {
    Avatar: typeof Avatar$h;
    Color: typeof Icon$K;
    Combine: typeof Combine$f;
    Text: typeof Icon$I;
    colorPrimary: string;
    title: string;
};
declare const Icons$h: CompoundedIcon$i;

type AvatarProps$g = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$g: React__default.NamedExoticComponent<AvatarProps$g>;

declare const Icon$H: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$e extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$e: React__default.NamedExoticComponent<CombineProps$e>;

declare const Icon$G: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$F: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$h = typeof Icon$G & {
    Avatar: typeof Avatar$g;
    Color: typeof Icon$H;
    Combine: typeof Combine$e;
    Text: typeof Icon$F;
    colorPrimary: string;
    title: string;
};
declare const Icons$g: CompoundedIcon$h;

type AvatarProps$f = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$f: React__default.NamedExoticComponent<AvatarProps$f>;

declare const Icon$E: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$D: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$C: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$g = typeof Icon$D & {
    Avatar: typeof Avatar$f;
    Color: typeof Icon$E;
    Text: typeof Icon$C;
    colorPrimary: string;
    title: string;
};
declare const Icons$f: CompoundedIcon$g;

type AvatarProps$e = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$e: React__default.NamedExoticComponent<AvatarProps$e>;

declare const Icon$B: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$d extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$d: React__default.NamedExoticComponent<CombineProps$d>;

declare const Icon$A: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$z: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$f = typeof Icon$A & {
    Avatar: typeof Avatar$e;
    Color: typeof Icon$B;
    Combine: typeof Combine$d;
    Text: typeof Icon$z;
    colorGradient: string;
    colorPrimary: string;
    title: string;
};
declare const Icons$e: CompoundedIcon$f;

type AvatarProps$d = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$d: React__default.NamedExoticComponent<AvatarProps$d>;

type CombineProps$c = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$c: React__default.NamedExoticComponent<CombineProps$c>;

declare const Icon$y: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$x: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$e = typeof Icon$y & {
    Avatar: typeof Avatar$d;
    Combine: typeof Combine$c;
    Text: typeof Icon$x;
    colorPrimary: string;
    title: string;
};
declare const Icons$d: CompoundedIcon$e;

type AvatarProps$c = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$c: React__default.NamedExoticComponent<AvatarProps$c>;

declare const Icon$w: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$b extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$b: React__default.NamedExoticComponent<CombineProps$b>;

declare const Icon$v: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$u: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$d = typeof Icon$v & {
    Avatar: typeof Avatar$c;
    Color: typeof Icon$w;
    Combine: typeof Combine$b;
    Text: typeof Icon$u;
    colorPrimary: string;
    title: string;
};
declare const Icons$c: CompoundedIcon$d;

type AvatarProps$b = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$b: React__default.NamedExoticComponent<AvatarProps$b>;

type CombineProps$a = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$a: React__default.NamedExoticComponent<CombineProps$a>;

declare const Icon$t: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$s: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$c = typeof Icon$t & {
    Avatar: typeof Avatar$b;
    Combine: typeof Combine$a;
    Text: typeof Icon$s;
    colorPrimary: string;
    title: string;
};
declare const Icons$b: CompoundedIcon$c;

type AvatarProps$a = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$a: React__default.NamedExoticComponent<AvatarProps$a>;

declare const Icon$r: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$9 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$9: React__default.NamedExoticComponent<CombineProps$9>;

declare const Icon$q: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$p: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$b = typeof Icon$q & {
    Avatar: typeof Avatar$a;
    Color: typeof Icon$r;
    Combine: typeof Combine$9;
    Text: typeof Icon$p;
    colorPrimary: string;
    title: string;
};
declare const Icons$a: CompoundedIcon$b;

type AvatarProps$9 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$9: React__default.NamedExoticComponent<AvatarProps$9>;

declare const Icon$o: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$8 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$8: React__default.NamedExoticComponent<CombineProps$8>;

declare const Icon$n: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$m: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$a = typeof Icon$n & {
    Avatar: typeof Avatar$9;
    Color: typeof Icon$o;
    Combine: typeof Combine$8;
    Text: typeof Icon$m;
    colorPrimary: string;
    title: string;
};
declare const Icons$9: CompoundedIcon$a;

type AvatarProps$8 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$8: React__default.NamedExoticComponent<AvatarProps$8>;

declare const Icon$l: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$k: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$9 = typeof Icon$l & {
    Avatar: typeof Avatar$8;
    Text: typeof Icon$k;
    colorPrimary: string;
    title: string;
};
declare const Icons$8: CompoundedIcon$9;

type AvatarProps$7 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$7: React__default.NamedExoticComponent<AvatarProps$7>;

declare const Icon$j: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$7 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$7: React__default.NamedExoticComponent<CombineProps$7>;

declare const Icon$i: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$h: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$8 = typeof Icon$i & {
    Avatar: typeof Avatar$7;
    Color: typeof Icon$j;
    Combine: typeof Combine$7;
    Text: typeof Icon$h;
    colorPrimary: string;
    title: string;
};
declare const Icons$7: CompoundedIcon$8;

type AvatarProps$6 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$6: React__default.NamedExoticComponent<AvatarProps$6>;

type CombineProps$6 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$6: React__default.NamedExoticComponent<CombineProps$6>;

declare const Icon$g: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$f: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$7 = typeof Icon$g & {
    Avatar: typeof Avatar$6;
    Combine: typeof Combine$6;
    Text: typeof Icon$f;
    colorPrimary: string;
    title: string;
};
declare const Icons$6: CompoundedIcon$7;

type AvatarProps$5 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$5: React__default.NamedExoticComponent<AvatarProps$5>;

declare const Icon$e: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$5 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$5: React__default.NamedExoticComponent<CombineProps$5>;

declare const Icon$d: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$c: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$6 = typeof Icon$d & {
    Avatar: typeof Avatar$5;
    Color: typeof Icon$e;
    Combine: typeof Combine$5;
    Text: typeof Icon$c;
    colorPrimary: string;
    title: string;
};
declare const Icons$5: CompoundedIcon$6;

type AvatarProps$4 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$4: React__default.NamedExoticComponent<AvatarProps$4>;

type CombineProps$4 = Omit<RNIconCombineProps$1, 'Icon' | 'Text'>;
declare const Combine$4: React__default.NamedExoticComponent<CombineProps$4>;

declare const Icon$b: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$a: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$5 = typeof Icon$b & {
    Avatar: typeof Avatar$4;
    Combine: typeof Combine$4;
    Text: typeof Icon$a;
    colorPrimary: string;
    title: string;
};
declare const Icons$4: CompoundedIcon$5;

type AvatarProps$3 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$3: React__default.NamedExoticComponent<AvatarProps$3>;

declare const Icon$9: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$3 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$3: React__default.NamedExoticComponent<CombineProps$3>;

declare const Icon$8: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$7: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$4 = typeof Icon$8 & {
    Avatar: typeof Avatar$3;
    Color: typeof Icon$9;
    Combine: typeof Combine$3;
    Text: typeof Icon$7;
    colorPrimary: string;
    title: string;
};
declare const Icons$3: CompoundedIcon$4;

type AvatarProps$2 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$2: React__default.NamedExoticComponent<AvatarProps$2>;

declare const Icon$6: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps$2 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine$2: React__default.NamedExoticComponent<CombineProps$2>;

declare const Icon$5: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon$4: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$3 = typeof Icon$5 & {
    Avatar: typeof Avatar$2;
    Color: typeof Icon$6;
    Combine: typeof Combine$2;
    Text: typeof Icon$4;
    colorPrimary: string;
    title: string;
};
declare const Icons$2: CompoundedIcon$3;

type AvatarProps$1 = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar$1: React__default.NamedExoticComponent<AvatarProps$1>;

interface CombineProps$1 extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'mono' | 'color';
}
declare const Combine$1: React__default.NamedExoticComponent<CombineProps$1>;

declare const Icon$3: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$2 = typeof Icon$3 & {
    Avatar: typeof Avatar$1;
    Combine: typeof Combine$1;
    Text: typeof Icon$h;
    colorPrimary: string;
    title: string;
};
declare const Icons$1: CompoundedIcon$2;

type AvatarProps = Omit<RNIconAvatarProps$1, 'Icon'>;
declare const Avatar: React__default.NamedExoticComponent<AvatarProps>;

declare const Icon$2: React__default.NamedExoticComponent<RNIconProps$1>;

interface CombineProps extends Omit<RNIconCombineProps$1, 'Icon' | 'Text'> {
    type?: 'color' | 'mono';
}
declare const Combine: React__default.NamedExoticComponent<CombineProps>;

declare const Icon$1: React__default.NamedExoticComponent<RNIconProps$1>;

declare const Icon: React__default.NamedExoticComponent<RNIconProps$1>;

type CompoundedIcon$1 = typeof Icon$1 & {
    Avatar: typeof Avatar;
    Color: typeof Icon$2;
    Combine: typeof Combine;
    Text: typeof Icon;
    colorPrimary: string;
    title: string;
};
declare const Icons: CompoundedIcon$1;

interface RNIconProps {
    [key: string]: any;
    color?: string;
    size?: number;
    style?: ViewStyle;
}
interface RNIconAvatarProps extends RNIconProps {
    background?: string;
    color?: string;
    iconMultiple?: number;
    size?: number;
}
interface RNIconTextProps extends RNIconProps {
    text?: string;
    textColor?: string;
}
interface RNIconCombineProps extends RNIconProps {
    spaceMultiple?: number;
    text?: string;
    textColor?: string;
    textMultiple?: number;
}
interface CompoundedIcon {
    Avatar: ComponentType<RNIconAvatarProps>;
    Color?: ComponentType<RNIconProps>;
    Combine?: ComponentType<RNIconCombineProps>;
    Text?: ComponentType<RNIconTextProps>;
    colorPrimary: string;
    title: string;
}

export { Icons$3J as Adobe, Icons$3I as AdobeFirefly, type CompoundedIcon$3J as AdobeFireflyProps, type CompoundedIcon$3K as AdobeProps, Icons$3H as Agui, type CompoundedIcon$3I as AguiProps, Icons$3G as Ai21, type CompoundedIcon$3H as Ai21Props, Icons$3F as Ai302, type CompoundedIcon$3G as Ai302Props, Icons$3E as Ai360, type CompoundedIcon$3F as Ai360Props, Icons$3D as AiHubMix, type CompoundedIcon$3E as AiHubMixProps, Icons$3C as AiMass, type CompoundedIcon$3D as AiMassProps, Icons$3A as AiStudio, type CompoundedIcon$3B as AiStudioProps, Icons$3B as AionLabs, type CompoundedIcon$3C as AionLabsProps, Icons$3z as AlephAlpha, type CompoundedIcon$3A as AlephAlphaProps, Icons$3y as Alibaba, Icons$3x as AlibabaCloud, type CompoundedIcon$3y as AlibabaCloudProps, type CompoundedIcon$3z as AlibabaProps, Icons$3w as AntGroup, type CompoundedIcon$3x as AntGroupProps, Icons$3v as Anthropic, type CompoundedIcon$3w as AnthropicProps, Icons$3u as Anyscale, type CompoundedIcon$3v as AnyscaleProps, Icons$3t as AssemblyAI, type CompoundedIcon$3u as AssemblyAIProps, Icons$3s as Automatic, type CompoundedIcon$3t as AutomaticProps, Icons$3r as Aws, type CompoundedIcon$3s as AwsProps, Icons$3q as Aya, type CompoundedIcon$3r as AyaProps, Icons$3p as Azure, Icons$3o as AzureAI, type CompoundedIcon$3p as AzureAIProps, type CompoundedIcon$3q as AzureProps, Icons$3n as BAAI, type CompoundedIcon$3o as BAAIProps, Icons$3m as Baichuan, type CompoundedIcon$3n as BaichuanProps, Icons$3l as Baidu, Icons$3k as BaiduCloud, type CompoundedIcon$3l as BaiduCloudProps, type CompoundedIcon$3m as BaiduProps, Icons$3j as Baseten, type CompoundedIcon$3k as BasetenProps, Icons$3i as Bedrock, type CompoundedIcon$3j as BedrockProps, Icons$3h as Bilibili, Icons$3g as BilibiliIndex, type CompoundedIcon$3h as BilibiliIndexProps, type CompoundedIcon$3i as BilibiliProps, Icons$3f as Bing, type CompoundedIcon$3g as BingProps, Icons$3e as BurnCloud, type CompoundedIcon$3f as BurnCloudProps, Icons$3d as ByteDance, type CompoundedIcon$3e as ByteDanceProps, Icons$3c as CentML, type CompoundedIcon$3d as CentMLProps, Icons$3b as Cerebras, type CompoundedIcon$3c as CerebrasProps, Icons$3a as ChatGLM, type CompoundedIcon$3b as ChatGLMProps, Icons$39 as Civitai, type CompoundedIcon$3a as CivitaiProps, Icons$38 as Claude, type CompoundedIcon$39 as ClaudeProps, Icons$37 as Cline, type CompoundedIcon$38 as ClineProps, Icons$36 as Clipdrop, type CompoundedIcon$37 as ClipdropProps, Icons$35 as Cloudflare, type CompoundedIcon$36 as CloudflareProps, Icons$34 as CodeGeeX, type CompoundedIcon$35 as CodeGeeXProps, Icons$33 as CogVideo, type CompoundedIcon$34 as CogVideoProps, Icons$32 as CogView, type CompoundedIcon$33 as CogViewProps, Icons$31 as Cohere, type CompoundedIcon$32 as CohereProps, Icons$30 as Colab, type CompoundedIcon$31 as ColabProps, Icons$2$ as ComfyUI, type CompoundedIcon$30 as ComfyUIProps, Icons$2_ as CommandA, type CompoundedIcon$2$ as CommandAProps, type CompoundedIcon, Icons$2Z as Copilot, Icons$2Y as CopilotKit, type CompoundedIcon$2Z as CopilotKitProps, type CompoundedIcon$2_ as CopilotProps, Icons$2X as Coqui, type CompoundedIcon$2Y as CoquiProps, Icons$2W as Coze, type CompoundedIcon$2X as CozeProps, Icons$2V as CrewAI, type CompoundedIcon$2W as CrewAIProps, Icons$2U as Crusoe, type CompoundedIcon$2V as CrusoeProps, Icons$2T as Cursor, type CompoundedIcon$2U as CursorProps, Icons$2S as Dalle, type CompoundedIcon$2T as DalleProps, Icons$2R as Dbrx, type CompoundedIcon$2S as DbrxProps, Icons$2Q as DeepAI, type CompoundedIcon$2R as DeepAIProps, Icons$2P as DeepInfra, type CompoundedIcon$2Q as DeepInfraProps, Icons$2O as DeepMind, type CompoundedIcon$2P as DeepMindProps, Icons$2N as DeepSeek, type CompoundedIcon$2O as DeepSeekProps, Icons$2M as Dify, type CompoundedIcon$2N as DifyProps, Icons$2L as Doc2X, type CompoundedIcon$2M as Doc2XProps, Icons$2K as DocSearch, type CompoundedIcon$2L as DocSearchProps, Icons$2J as Dolphin, type CompoundedIcon$2K as DolphinProps, Icons$2I as Doubao, type CompoundedIcon$2J as DoubaoProps, Icons$2H as DreamMachine, type CompoundedIcon$2I as DreamMachineProps, Icons$2G as ElevenLabs, type CompoundedIcon$2H as ElevenLabsProps, Icons$2F as ElevenX, type CompoundedIcon$2G as ElevenXProps, Icons$2E as Exa, type CompoundedIcon$2F as ExaProps, Icons$2D as Fal, type CompoundedIcon$2E as FalProps, Icons$2C as FastGPT, type CompoundedIcon$2D as FastGPTProps, Icons$2B as Featherless, type CompoundedIcon$2C as FeatherlessProps, Icons$2A as Figma, type CompoundedIcon$2B as FigmaProps, Icons$2z as Fireworks, type CompoundedIcon$2A as FireworksProps, Icons$2y as FishAudio, type CompoundedIcon$2z as FishAudioProps, Icons$2x as Flora, type CompoundedIcon$2y as FloraProps, Icons$2w as Flowith, type CompoundedIcon$2x as FlowithProps, Icons$2v as Flux, type CompoundedIcon$2w as FluxProps, Icons$2u as Friendli, type CompoundedIcon$2v as FriendliProps, Icons$2m as GLMV, type CompoundedIcon$2n as GLMVProps, Icons$2t as Gemini, type CompoundedIcon$2u as GeminiProps, Icons$2s as Gemma, type CompoundedIcon$2t as GemmaProps, Icons$2r as GiteeAI, type CompoundedIcon$2s as GiteeAIProps, Icons$2q as Github, Icons$2p as GithubCopilot, type CompoundedIcon$2q as GithubCopilotProps, type CompoundedIcon$2r as GithubProps, Icons$2o as Glama, type CompoundedIcon$2p as GlamaProps, Icons$2n as Glif, type CompoundedIcon$2o as GlifProps, Icons$2l as Google, type CompoundedIcon$2m as GoogleProps, Icons$2k as Goose, type CompoundedIcon$2l as GooseProps, Icons$2j as Gradio, type CompoundedIcon$2k as GradioProps, Icons$2i as Greptile, type CompoundedIcon$2j as GreptileProps, Icons$2h as Grok, type CompoundedIcon$2i as GrokProps, Icons$2g as Groq, type CompoundedIcon$2h as GroqProps, Icons$2f as Hailuo, type CompoundedIcon$2g as HailuoProps, Icons$2e as Haiper, type CompoundedIcon$2f as HaiperProps, Icons$2d as Hedra, type CompoundedIcon$2e as HedraProps, Icons$2c as Higress, type CompoundedIcon$2d as HigressProps, Icons$2b as HuggingFace, type CompoundedIcon$2c as HuggingFaceProps, Icons$2a as Hunyuan, type CompoundedIcon$2b as HunyuanProps, Icons$29 as Hyperbolic, type CompoundedIcon$2a as HyperbolicProps, Icons$28 as IBM, type CompoundedIcon$29 as IBMProps, Icons$26 as IFlyTekCloud, type CompoundedIcon$27 as IFlyTekCloudProps, RNIconAvatar as IconAvatar, RNIconCombine as IconCombine, Icons$27 as Ideogram, type CompoundedIcon$28 as IdeogramProps, Icons$25 as Inference, type CompoundedIcon$26 as InferenceProps, Icons$24 as Infermatic, type CompoundedIcon$25 as InfermaticProps, Icons$23 as Infinigence, type CompoundedIcon$24 as InfinigenceProps, Icons$22 as Inflection, type CompoundedIcon$23 as InflectionProps, Icons$21 as InternLM, type CompoundedIcon$22 as InternLMProps, Icons$20 as Jimeng, type CompoundedIcon$21 as JimengProps, Icons$1$ as Jina, type CompoundedIcon$20 as JinaProps, Icons$1_ as Kera, type CompoundedIcon$1$ as KeraProps, Icons$1Z as Kimi, type CompoundedIcon$1_ as KimiProps, Icons$1Y as Kling, type CompoundedIcon$1Z as KlingProps, Icons$1X as Kluster, type CompoundedIcon$1Y as KlusterProps, Icons$1W as Kolors, type CompoundedIcon$1X as KolorsProps, Icons$1P as LG, type CompoundedIcon$1Q as LGProps, Icons$1K as LLaVA, type CompoundedIcon$1L as LLaVAProps, Icons$1V as Lambda, type CompoundedIcon$1W as LambdaProps, Icons$1U as LangChain, type CompoundedIcon$1V as LangChainProps, Icons$1S as LangGraph, type CompoundedIcon$1T as LangGraphProps, Icons$1R as LangSmith, type CompoundedIcon$1S as LangSmithProps, Icons$1T as Langfuse, type CompoundedIcon$1U as LangfuseProps, Icons$1Q as LeptonAI, type CompoundedIcon$1R as LeptonAIProps, Icons$1O as Lightricks, type CompoundedIcon$1P as LightricksProps, Icons$1N as Liquid, type CompoundedIcon$1O as LiquidProps, Icons$1M as LiveKit, type CompoundedIcon$1N as LiveKitProps, Icons$1L as LlamaIndex, type CompoundedIcon$1M as LlamaIndexProps, Icons$1J as LmStudio, type CompoundedIcon$1K as LmStudioProps, Icons$1I as LobeHub, type CompoundedIcon$1J as LobeHubProps, Icons$1H as Lovable, type CompoundedIcon$1I as LovableProps, Icons$1G as Luma, type CompoundedIcon$1H as LumaProps, Icons$1B as MCP, type CompoundedIcon$1C as MCPProps, Icons$1F as Magic, type CompoundedIcon$1G as MagicProps, Icons$1E as Make, type CompoundedIcon$1F as MakeProps, Icons$1D as Manus, type CompoundedIcon$1E as ManusProps, Icons$1C as Mastra, type CompoundedIcon$1D as MastraProps, Icons$1A as McpSo, type CompoundedIcon$1B as McpSoProps, Icons$1z as Menlo, type CompoundedIcon$1A as MenloProps, Icons$1y as Meta, Icons$1x as MetaAI, type CompoundedIcon$1y as MetaAIProps, Icons$1w as MetaGPT, type CompoundedIcon$1x as MetaGPTProps, type CompoundedIcon$1z as MetaProps, Icons$1v as Microsoft, type CompoundedIcon$1w as MicrosoftProps, Icons$1u as Midjourney, type CompoundedIcon$1v as MidjourneyProps, Icons$1t as Minimax, type CompoundedIcon$1u as MinimaxProps, Icons$1s as Mistral, type CompoundedIcon$1t as MistralProps, RNModelIcon as ModelIcon, RNModelProvider as ModelProvider, Icons$1r as ModelScope, type CompoundedIcon$1s as ModelScopeProps, RNModelTag as ModelTag, Icons$1q as Monica, type CompoundedIcon$1r as MonicaProps, Icons$1p as Moonshot, type CompoundedIcon$1q as MoonshotProps, Icons$1o as MyShell, type CompoundedIcon$1p as MyShellProps, Icons$1n as N8n, type CompoundedIcon$1o as N8nProps, Icons$1f as NPLCloud, type CompoundedIcon$1g as NPLCloudProps, Icons$1m as Nebius, type CompoundedIcon$1n as NebiusProps, Icons$1l as NotebookLM, type CompoundedIcon$1m as NotebookLMProps, Icons$1k as Notion, type CompoundedIcon$1l as NotionProps, Icons$1j as NousResearch, type CompoundedIcon$1k as NousResearchProps, Icons$1i as Nova, type CompoundedIcon$1j as NovaProps, Icons$1h as NovelAI, type CompoundedIcon$1i as NovelAIProps, Icons$1g as Novita, type CompoundedIcon$1h as NovitaProps, Icons$1e as Nvidia, type CompoundedIcon$1f as NvidiaProps, Icons$1d as Ollama, type CompoundedIcon$1e as OllamaProps, Icons$1c as OpenAI, type CompoundedIcon$1d as OpenAIProps, Icons$1b as OpenChat, type CompoundedIcon$1c as OpenChatProps, Icons$1a as OpenRouter, type CompoundedIcon$1b as OpenRouterProps, Icons$19 as OpenWebUI, type CompoundedIcon$1a as OpenWebUIProps, Icons$_ as PPIO, type CompoundedIcon$$ as PPIOProps, Icons$18 as PaLM, type CompoundedIcon$19 as PaLMProps, Icons$17 as Parasail, type CompoundedIcon$18 as ParasailProps, Icons$16 as Perplexity, type CompoundedIcon$17 as PerplexityProps, Icons$15 as Phidata, type CompoundedIcon$16 as PhidataProps, Icons$14 as Phind, type CompoundedIcon$15 as PhindProps, Icons$13 as Pika, type CompoundedIcon$14 as PikaProps, Icons$12 as PixVerse, type CompoundedIcon$13 as PixVerseProps, Icons$11 as Player2, type CompoundedIcon$12 as Player2Props, Icons$10 as Poe, type CompoundedIcon$11 as PoeProps, Icons$$ as Pollinations, type CompoundedIcon$10 as PollinationsProps, RNProviderCombineMain as ProviderCombine, RNProviderIcon as ProviderIcon, Icons$Z as PydanticAI, type CompoundedIcon$_ as PydanticAIProps, Icons$Y as Qingyan, type CompoundedIcon$Z as QingyanProps, Icons$X as Qiniu, type CompoundedIcon$Y as QiniuProps, Icons$W as Qwen, type CompoundedIcon$X as QwenProps, type RNIconAvatarProps, type RNIconCombineProps, type RNIconProps, type RNIconTextProps, Icons$R as RSSHub, type CompoundedIcon$S as RSSHubProps, Icons$V as Railway, type CompoundedIcon$W as RailwayProps, Icons$U as Recraft, type CompoundedIcon$V as RecraftProps, Icons$T as Replicate, type CompoundedIcon$U as ReplicateProps, Icons$S as Replit, type CompoundedIcon$T as ReplitProps, Icons$Q as Runway, type CompoundedIcon$R as RunwayProps, Icons$P as Rwkv, type CompoundedIcon$Q as RwkvProps, Icons$O as SambaNova, type CompoundedIcon$P as SambaNovaProps, Icons$N as Search1API, type CompoundedIcon$O as Search1APIProps, Icons$M as SearchApi, type CompoundedIcon$N as SearchApiProps, Icons$L as SenseNova, type CompoundedIcon$M as SenseNovaProps, Icons$K as SiliconCloud, type CompoundedIcon$L as SiliconCloudProps, Icons$J as Skywork, type CompoundedIcon$K as SkyworkProps, Icons$I as Smithery, type CompoundedIcon$J as SmitheryProps, Icons$H as Snowflake, type CompoundedIcon$I as SnowflakeProps, Icons$G as Spark, type CompoundedIcon$H as SparkProps, Icons$F as Stability, type CompoundedIcon$G as StabilityProps, Icons$E as StateCloud, type CompoundedIcon$F as StateCloudProps, Icons$D as Stepfun, type CompoundedIcon$E as StepfunProps, Icons$C as Suno, type CompoundedIcon$D as SunoProps, Icons$B as Sync, type CompoundedIcon$C as SyncProps, Icons$v as TII, type CompoundedIcon$w as TIIProps, Icons$A as Targon, type CompoundedIcon$B as TargonProps, Icons$z as Tavily, type CompoundedIcon$A as TavilyProps, Icons$y as Tencent, Icons$x as TencentCloud, type CompoundedIcon$y as TencentCloudProps, type CompoundedIcon$z as TencentProps, Icons$w as Tiangong, type CompoundedIcon$x as TiangongProps, Icons$u as Together, type CompoundedIcon$v as TogetherProps, Icons$t as TopazLabs, type CompoundedIcon$u as TopazLabsProps, Icons$s as Trae, type CompoundedIcon$t as TraeProps, Icons$r as Tripo, type CompoundedIcon$s as TripoProps, Icons$q as Udio, type CompoundedIcon$r as UdioProps, Icons$p as Unstructured, type CompoundedIcon$q as UnstructuredProps, Icons$o as Upstage, type CompoundedIcon$p as UpstageProps, Icons$n as V0, type CompoundedIcon$o as V0Props, Icons$m as VectorizerAI, type CompoundedIcon$n as VectorizerAIProps, Icons$l as Vercel, type CompoundedIcon$m as VercelProps, Icons$k as VertexAI, type CompoundedIcon$l as VertexAIProps, Icons$j as Vidu, type CompoundedIcon$k as ViduProps, Icons$i as Viggle, type CompoundedIcon$j as ViggleProps, Icons$h as Vllm, type CompoundedIcon$i as VllmProps, Icons$g as Volcengine, type CompoundedIcon$h as VolcengineProps, Icons$f as Voyage, type CompoundedIcon$g as VoyageProps, Icons$e as Wenxin, type CompoundedIcon$f as WenxinProps, Icons$d as Windsurf, type CompoundedIcon$e as WindsurfProps, Icons$c as WorkersAI, type CompoundedIcon$d as WorkersAIProps, Icons$b as XAI, type CompoundedIcon$c as XAIProps, Icons$a as Xinference, type CompoundedIcon$b as XinferenceProps, Icons$9 as Xuanyuan, type CompoundedIcon$a as XuanyuanProps, Icons$8 as Yandex, type CompoundedIcon$9 as YandexProps, Icons$7 as Yi, type CompoundedIcon$8 as YiProps, Icons$6 as YouMind, type CompoundedIcon$7 as YouMindProps, Icons$5 as Yuanbao, type CompoundedIcon$6 as YuanbaoProps, Icons$4 as ZAI, type CompoundedIcon$5 as ZAIProps, Icons$3 as Zapier, type CompoundedIcon$4 as ZapierProps, Icons$2 as Zeabur, type CompoundedIcon$3 as ZeaburProps, Icons$1 as ZeroOne, type CompoundedIcon$2 as ZeroOneProps, Icons as Zhipu, type CompoundedIcon$1 as ZhipuProps, rnModelMappings as modelMappings, rnProviderMappings as providerMappings };

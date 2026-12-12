"use strict";
/**
 * 单元注册表：id / 分组 / 文案键 / 图标 / 组件。
 * 顺序即侧栏顺序；分组顺序在 views/tools.cjs 里声明。
 */
module.exports = [
  {
    id: "json",
    group: "json",
    titleKey: "unitJson",
    descKey: "unitJsonDesc",
    icon: "braces",
    component: require("./json/index.cjs"),
  },
  {
    id: "convert",
    group: "json",
    titleKey: "unitConvert",
    descKey: "unitConvertDesc",
    icon: "arrow-right-left",
    component: require("./convert/index.cjs"),
  },
  {
    id: "xml",
    group: "json",
    titleKey: "unitXml",
    descKey: "unitXmlDesc",
    icon: "code",
    component: require("./xml/index.cjs"),
  },
  {
    id: "encoding",
    group: "enc",
    titleKey: "unitEnc",
    descKey: "unitEncDesc",
    icon: "binary",
    component: require("./encoding/index.cjs"),
  },
  {
    id: "hash",
    group: "crypto",
    titleKey: "unitHash",
    descKey: "unitHashDesc",
    icon: "hash",
    component: require("./hash/index.cjs"),
  },
  {
    id: "aes",
    group: "crypto",
    titleKey: "unitAes",
    descKey: "unitAesDesc",
    icon: "lock",
    component: require("./aes/index.cjs"),
  },
  {
    id: "rsa",
    group: "crypto",
    titleKey: "unitRsa",
    descKey: "unitRsaDesc",
    icon: "key",
    component: require("./rsa/index.cjs"),
  },
  {
    id: "bcrypt",
    group: "crypto",
    titleKey: "unitBcrypt",
    descKey: "unitBcryptDesc",
    icon: "lock",
    component: require("./bcrypt/index.cjs"),
  },
  {
    id: "pwd",
    group: "crypto",
    titleKey: "unitPwd",
    descKey: "unitPwdDesc",
    icon: "dice",
    component: require("./pwd/index.cjs"),
  },
  {
    id: "timestamp",
    group: "time",
    titleKey: "unitTs",
    descKey: "unitTsDesc",
    icon: "clock",
    component: require("./timestamp/index.cjs"),
  },
];

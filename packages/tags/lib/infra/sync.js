/**
 * 标签域：tag/tag_mapping 都是行级表，LWW 由协议层处理。
 * 配置方案归宿主统一配置中心（host_config_scheme），不参与本域同步。
 */
export const tagSync = {
  tables: [
    { name: "tag" },
    {
      name: "tag_mapping",
      uniqueKeys: [["tag_id", "item_id", "item_type"]],
      uniquePolicy: "lww-tombstone",
    },
  ],
};

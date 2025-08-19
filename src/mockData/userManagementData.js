export const mockUserManagementData = {
  statement_id: "01f07222-1bf6-1379-9617-8c1e9a1f2726",
  status: {
    state: "SUCCEEDED",
  },
  manifest: {
    format: "JSON_ARRAY",
    schema: {
      column_count: 4,
      columns: [
        {
          name: "dashboard_id",
          type_text: "STRING",
          type_name: "STRING",
          position: 0,
        },
        {
          name: "ad_group",
          type_text: "STRING",
          type_name: "STRING",
          position: 1,
        },
        {
          name: "privilege",
          type_text: "STRING",
          type_name: "STRING",
          position: 2,
        },
        {
          name: "processed_at",
          type_text: "TIMESTAMP",
          type_name: "TIMESTAMP",
          position: 3,
        },
      ],
    },
    total_chunk_count: 1,
    chunks: [
      {
        chunk_index: 0,
        row_offset: 0,
        row_count: 5,
      },
    ],
    total_row_count: 5,
    truncated: false,
  },
  result: {
    chunk_index: 0,
    row_offset: 0,
    row_count: 5,
    data_array: [
      [
        "01f021f28598149bb40e4e24629ee8db",
        "cs215361@caresource.com",
        "CAN_MANAGE",
        null,
      ],
      [
        "01f021f288df1cf3a0a9582d0f2c9563",
        "CSPRD_MDP_PlatformServices",
        "CAN_VIEW",
        null,
      ],
      [
        "01f021f3029f18f093dbdfd1db5d3e47",
        "jwhume@caresource.com",
        "CAN_MANAGE",
        null,
      ],
      [
        "01f021f2fba71e5aa648872387a40bf6",
        "CSPRD_MDP_CLOUD_ADMINS",
        "CAN_RUN",
        null,
      ],
      ["test1", "cs215361@caresource.com", null, null],
      // Additional dummy data
      ["dummy001", "user1@company.com", "CAN_VIEW", "2025-08-15T10:00:00.000Z"],
      [
        "dummy002",
        "user2@company.com",
        "CAN_MANAGE",
        "2025-08-15T11:00:00.000Z",
      ],
      ["dummy003", "user3@company.com", "CAN_RUN", "2025-08-15T12:00:00.000Z"],
      ["dummy004", "user4@company.com", "CAN_VIEW", "2025-08-15T13:00:00.000Z"],
      [
        "dummy005",
        "user5@company.com",
        "CAN_MANAGE",
        "2025-08-15T14:00:00.000Z",
      ],
      ["dummy006", "user6@company.com", "CAN_VIEW", "2025-08-15T15:00:00.000Z"],
      [
        "dummy007",
        "user7@company.com",
        "CAN_MANAGE",
        "2025-08-15T16:00:00.000Z",
      ],
      ["dummy008", "user8@company.com", "CAN_RUN", "2025-08-15T17:00:00.000Z"],
      ["dummy009", "user9@company.com", "CAN_VIEW", "2025-08-15T18:00:00.000Z"],
      [
        "dummy010",
        "user10@company.com",
        "CAN_MANAGE",
        "2025-08-15T19:00:00.000Z",
      ],
      ["dummy011", "user11@company.com", "CAN_RUN", "2025-08-15T20:00:00.000Z"],
      [
        "dummy012",
        "user12@company.com",
        "CAN_VIEW",
        "2025-08-15T21:00:00.000Z",
      ],
      [
        "dummy013",
        "user13@company.com",
        "CAN_MANAGE",
        "2025-08-15T22:00:00.000Z",
      ],
      ["dummy014", "user14@company.com", "CAN_RUN", "2025-08-15T23:00:00.000Z"],
      [
        "dummy015",
        "user15@company.com",
        "CAN_VIEW",
        "2025-08-16T00:00:00.000Z",
      ],
    ],
  },
};

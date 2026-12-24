// One silent H.264 track, constant frame rate, no B-frames. The browser supplies
// length-prefixed samples and an AVCDecoderConfigurationRecord via WebCodecs.
import { Buffer } from "node:buffer";

function u32(...values) {
  const bytes = Buffer.alloc(values.length * 4);
  values.forEach((n, i) => bytes.writeUInt32BE(n >>> 0, i * 4));
  return bytes;
}
function u16(...values) {
  const bytes = Buffer.alloc(values.length * 2);
  values.forEach((n, i) => bytes.writeUInt16BE(n, i * 2));
  return bytes;
}
function box(tag, ...chunks) {
  const data = Buffer.concat(chunks);
  return Buffer.concat([u32(8 + data.length), Buffer.from(tag), data]);
}
const full = (type, ...parts) => box(type, u32(0), ...parts);
const matrix = u32(65536, 0, 0, 0, 65536, 0, 0, 0, 1073741824);

export function movie({ width, height, fps, samples, config, keys }) {
  const frames = samples.map((sample) => Buffer.from(sample, "base64"));
  const n = frames.length;
  if (!n || !config || keys[0] !== 1) throw Error("No decodable keyframe");
  const ftyp = box(
    "ftyp",
    Buffer.from("isom"),
    u32(512),
    Buffer.from("isomiso2avc1mp41"),
  );
  const mvhd = full(
    "mvhd",
    u32(0, 0, fps, n, 65536, 16777216, 0, 0),
    matrix,
    Buffer.alloc(24),
    u32(2),
  );
  const tkhd = box(
    "tkhd",
    u32(7, 0, 0, 1, 0, n),
    Buffer.alloc(16),
    matrix,
    u32(width << 16, height << 16),
  );
  const mdhd = full("mdhd", u32(0, 0, fps, n), u16(0x55c4, 0));
  const hdlr = full(
    "hdlr",
    u32(0),
    Buffer.from("vide"),
    Buffer.alloc(12),
    Buffer.from("Video\0"),
  );
  const vmhd = box("vmhd", u32(1, 0, 0));
  const dinf = box("dinf", full("dref", u32(1), box("url ", u32(1))));
  const avc = box(
    "avc1",
    Buffer.alloc(6),
    u16(1),
    Buffer.alloc(16),
    u16(width, height),
    u32(72 << 16, 72 << 16, 0),
    u16(1),
    Buffer.alloc(32),
    u16(24, 65535),
    box("avcC", Buffer.from(config, "base64")),
  );
  const table = (offset) =>
    box(
      "stbl",
      full("stsd", u32(1), avc),
      full("stts", u32(1, n, 1)),
      full("stss", u32(keys.length, ...keys)),
      full("stsc", u32(1, 1, n, 1)),
      full("stsz", u32(0, n, ...frames.map((f) => f.length))),
      full("stco", u32(1, offset)),
    );
  const meta = (offset) =>
    box(
      "moov",
      mvhd,
      box(
        "trak",
        tkhd,
        box("mdia", mdhd, hdlr, box("minf", vmhd, dinf, table(offset))),
      ),
    );
  return Buffer.concat([
    ftyp,
    meta(ftyp.length + meta(0).length + 8),
    box("mdat", ...frames),
  ]);
}

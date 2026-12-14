const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');
const { createCanvas, loadImage } = require('@napi-rs/canvas');

const MAX_SIZE = 2048;

module.exports = {
  data: new SlashCommandBuilder()
    .setName('gif')
    .setDescription('Превращает ваше изображение в гифку')
    .addAttachmentOption(opt =>
      opt.setName('image')
        .setDescription('Изображение для превращения в гифку')
        .setRequired(true)
    ),

  async execute(interaction) {
    await interaction.deferReply();

    const attachment = interaction.options.getAttachment('image');

    if (!attachment.contentType?.startsWith('image/')) {
      return interaction.editReply({ content: 'Прикрепи изображение (PNG, JPG, WebP).' });
    }

    if (attachment.contentType === 'image/gif') {
      return interaction.editReply({ content: 'Это уже гифка.' });
    }

    const response = await fetch(attachment.url);
    const buffer = Buffer.from(await response.arrayBuffer());
    const userImage = await loadImage(buffer);

    const scale = Math.min(1, MAX_SIZE / userImage.width, MAX_SIZE / userImage.height);
    const width = Math.round(userImage.width * scale);
    const height = Math.round(userImage.height * scale);

    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(userImage, 0, 0, width, height);

    const result = await canvas.encode('gif');
    const file = new AttachmentBuilder(result, { name: 'image.gif' });

    await interaction.editReply({ files: [file] });
  },
};

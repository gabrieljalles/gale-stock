import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { getBrand } from 'src/brand';

// O <img src="cid:..."> dos templates aponta pra este anexo.
const LOGO_CID = 'logo@marca';

@Injectable()
export class MailService {
  constructor(private readonly mailer: MailerService) {}

  /**
   * Nome, endereço e logo da marca, comuns aos dois e-mails. Os templates
   * rodam em modo strict: toda chave usada precisa existir aqui, mesmo vazia.
   */
  private brandContext() {
    const brand = getBrand();
    const site = process.env.FRONT_URL_SITE;
    return {
      context: {
        brandName: brand.name,
        brandFullName: brand.fullName,
        brandCnpj: brand.cnpj,
        brandAddress: brand.address,
        hasLogo: Boolean(brand.emailLogoUrl),
        accentColor: brand.emailColors.accent,
        accentTextColor: brand.emailColors.accentText,
        year: new Date().getFullYear(),
        siteUrl: site,
        privacyUrl: `${site}/privacy-policies`,
        termsUrl: `${site}/terms-of-use`,
      },
      // Sem logo cadastrado, nada é anexado e o template esconde a imagem.
      attachments: brand.emailLogoUrl
        ? [{ filename: 'logo.png', path: brand.emailLogoUrl, cid: LOGO_CID }]
        : [],
    };
  }

  async sendVerificationEmail(
    email: string,
    name: string,
    token: string,
    baseURL: string,
  ) {
    const confirmationUrl = `${baseURL}/auth/verify?token=${token}`;
    const firstName = name.trim().split(' ')[0] || '';
    const { context, attachments } = this.brandContext();

    await this.mailer.sendMail({
      to: email,
      subject: getBrand().mailSubjects.verification,
      template: 'verification',
      context: {
        ...context,
        title: 'Confirmação de E-mail',
        name: firstName,
        confirmationUrl,
      },
      attachments,
    });
  }

  async sendPasswordResetEmail(
    email: string,
    name: string,
    token: string,
    baseURL: string,
  ) {
    const resetUrl = `${process.env.FRONT_URL_SITE}/login/reset-password?token=${token}`;
    const firstName = name.trim().split(' ')[0] || '';
    const { context, attachments } = this.brandContext();

    await this.mailer.sendMail({
      to: email,
      subject: getBrand().mailSubjects.passwordReset,
      template: 'passwordchanger',
      context: {
        ...context,
        title: 'Alteração de senha',
        name: firstName,
        resetUrl,
      },
      attachments,
    });
  }
}

@JsonAccess(serializable='always' deserializable='always')
public class ETEmail {
	@AuraEnabled
	public String subject { get; set; }
	@AuraEnabled
	public String body { get; set; }
	@AuraEnabled
	public String fromAddress { get; set; }
	@AuraEnabled
	public String toAddress { get; set; }
	@AuraEnabled
	public String ccAddress { get; set; }
	@AuraEnabled
	public String bccAddress { get; set; }
	@AuraEnabled
	public String templateId { get; set; }
}
